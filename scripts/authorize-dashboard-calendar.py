"""One-time Google Desktop OAuth grant; saves a local Supabase dotenv file."""
import argparse
import base64
import hashlib
import hmac
from http.server import BaseHTTPRequestHandler, HTTPServer
import json
import os
from pathlib import Path
import re
import secrets
import sys
import time
from urllib.parse import parse_qs, urlencode, urlsplit
from urllib.request import Request, urlopen
import webbrowser

SCOPE = 'https://www.googleapis.com/auth/calendar.events.owned.readonly'
AUTHORIZE = 'https://accounts.google.com/o/oauth2/v2/auth'
TOKEN_ENDPOINT = 'https://oauth2.googleapis.com/token'


def authorize(client_id, client_secret):
    state = secrets.token_urlsafe(32)
    verifier = secrets.token_urlsafe(64)
    challenge = base64.urlsafe_b64encode(hashlib.sha256(verifier.encode()).digest()).decode().rstrip('=')
    result = {}

    class Callback(BaseHTTPRequestHandler):
        def do_GET(self):
            path = urlsplit(self.path)
            query = parse_qs(path.query)
            if path.path != '/' or not hmac.compare_digest(query.get('state', [''])[0], state):
                self.send_error(404)
                return
            result['code'] = query.get('code', [''])[0]
            self.send_response(200)
            self.send_header('Content-Type', 'text/plain; charset=utf-8')
            self.send_header('Cache-Control', 'no-store')
            self.end_headers()
            self.wfile.write('Можно закрыть вкладку и вернуться в Терминал.'.encode())

        def log_message(self, *_):
            pass

    with HTTPServer(('127.0.0.1', 0), Callback) as server:
        server.timeout = 1
        redirect_uri = f'http://127.0.0.1:{server.server_port}/'
        url = AUTHORIZE + '?' + urlencode({
            'client_id': client_id, 'redirect_uri': redirect_uri, 'response_type': 'code', 'scope': SCOPE,
            'access_type': 'offline', 'prompt': 'consent', 'state': state,
            'code_challenge': challenge, 'code_challenge_method': 'S256',
        })
        if not webbrowser.open(url):
            raise RuntimeError('Браузер не открылся.')
        deadline = time.monotonic() + 180
        while not result and time.monotonic() < deadline:
            server.handle_request()
    if not result.get('code'):
        raise RuntimeError('Google не вернул разрешение. Проверь выбранный аккаунт и согласие.')

    body = urlencode({
        'client_id': client_id, 'client_secret': client_secret, 'code': result['code'],
        'redirect_uri': redirect_uri, 'code_verifier': verifier, 'grant_type': 'authorization_code',
    }).encode()
    try:
        with urlopen(Request(TOKEN_ENDPOINT, data=body), timeout=12) as response:
            token = json.load(response)
    except OSError:
        raise RuntimeError('Google не обменял разрешение на токен.') from None
    if set(token.get('scope', '').split()) != {SCOPE} or not token.get('refresh_token'):
        raise RuntimeError('Google не выдал постоянный токен с нужным разрешением.')
    if token.get('refresh_token_expires_in') is not None:
        raise RuntimeError('Доступ ограничен по времени. Проверь Personal mode в проекте Google.')
    return token['refresh_token']


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('client_json', type=Path, help='Локальный JSON клиента Desktop app из Google Auth Platform')
    parser.add_argument('--output', type=Path, default=Path.home() / '.config/shatrovy/calendar.secrets.env')
    args = parser.parse_args()
    output = args.output.expanduser()
    if output.exists():
        raise RuntimeError('Файл уже существует. Выбери другой путь через --output.')
    try:
        config = json.loads(args.client_json.expanduser().read_text())['installed']
        client_id = config['client_id']
        client_secret = config['client_secret']
    except (OSError, KeyError, TypeError, ValueError):
        raise RuntimeError('Нужен JSON клиента типа Desktop app.') from None
    if not re.fullmatch(r'[A-Za-z0-9._-]+\.apps\.googleusercontent\.com', client_id):
        raise RuntimeError('Некорректный Client ID.')
    token = authorize(client_id, client_secret)
    fields = {
        'DASHBOARD_GOOGLE_CLIENT_ID': client_id,
        'DASHBOARD_GOOGLE_CLIENT_SECRET': client_secret,
        'DASHBOARD_GOOGLE_REFRESH_TOKEN': token,
    }
    if any(not isinstance(value, str) or not re.fullmatch(r'[A-Za-z0-9_./+~-]+', value) for value in fields.values()):
        raise RuntimeError('Неожиданный формат полученного секрета.')
    output.parent.mkdir(mode=0o700, parents=True, exist_ok=True)
    fd = os.open(output, os.O_CREAT | os.O_EXCL | os.O_WRONLY | os.O_NOFOLLOW, 0o600)
    with os.fdopen(fd, 'w') as stream:
        for name, value in fields.items():
            stream.write(f'{name}={value}\n')
    print(f'Файл секретов сохранён локально: {output}')


if __name__ == '__main__':
    try:
        main()
    except (RuntimeError, OSError) as exc:
        print(f'Подключение не завершилось: {exc}', file=sys.stderr)
        sys.exit(1)
