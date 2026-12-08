#!/usr/bin/env bash
# Verify GitHub Pages and the bundle requested by the public Tilda loader.
set -euo pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$root"

repo='vashatrov/shatrovy-app'
page='https://shatrovphoto.ru/shatrovy'
bundle='https://vashatrov.github.io/shatrovy-app/app.js'
commit="$(git rev-parse --verify "${1:-HEAD}^{commit}")"
wait_seconds="${WAIT_SECONDS:-180}"
poll_seconds="${POLL_SECONDS:-10}"

if [[ ! "$wait_seconds" =~ ^[1-9][0-9]*$ || ! "$poll_seconds" =~ ^[1-9][0-9]*$ ]]; then
  printf '%s\n' 'WAIT_SECONDS and POLL_SECONDS must be positive integers.' >&2
  exit 2
fi

for cmd in gh curl python3; do
  command -v "$cmd" >/dev/null || { printf 'Missing command: %s\n' "$cmd" >&2; exit 2; }
done

tmp="$(mktemp -d "${TMPDIR:-/tmp}/shatrovy-release.XXXXXX")"
trap 'rm -rf "$tmp"' EXIT
git show "$commit:docs/app.js" > "$tmp/expected.js"
test -s "$tmp/expected.js"

verify_bundles() {
  local fresh="$1" path
  while IFS= read -r path; do
    case "$path" in
      docs/app.js|docs/app-*.js)
        git show "$commit:$path" > "$tmp/expected.js" &&
          curl -fsSL --max-time 12 -H 'Cache-Control: no-cache' "${bundle%/*}/${path#docs/}?v=$fresh" -o "$tmp/published.js" &&
          cmp -s "$tmp/expected.js" "$tmp/published.js" || return 1
        ;;
    esac
  done < <(git ls-tree -r --name-only "$commit" docs)
}

deadline=$((SECONDS + wait_seconds))
reason='No matching GitHub Pages build yet.'
while :; do
  if ! info="$(GH_PROMPT_DISABLED=1 gh api "repos/$repo/pages/builds/latest" --jq '[.status, .commit] | @tsv')"; then
    printf '%s\n' 'Cannot check GitHub Pages build status. Verify that gh is signed in and has Pages read access.' >&2
    exit 1
  fi
  IFS=$'\t' read -r status published_commit <<< "$info"
  if [[ "$published_commit" == "$commit" && "$status" == errored ]]; then
    printf 'GitHub Pages build for %s failed.\n' "$commit" >&2
    exit 1
  fi

  reason="Pages: ${status:-unknown} for ${published_commit:-unknown}; expected built for $commit."
  if [[ "$published_commit" == "$commit" && "$status" == built ]]; then
    fresh="$(date +%s)-$$-$SECONDS"
    if curl -fsSL --max-time 12 -H 'Cache-Control: no-cache' "$page?release_check=$fresh" -o "$tmp/tilda.html" &&
      python3 - "$tmp/tilda.html" "$bundle" <<'PY'
from html.parser import HTMLParser
from pathlib import Path
import re
import sys
from urllib.parse import urlsplit

html, bundle = sys.argv[1:]
base = bundle.rsplit("/", 1)[0] + "/"

class Loader(HTMLParser):
    def __init__(self):
        super().__init__()
        self.in_script = False
        self.found = False

    def handle_starttag(self, tag, attrs):
        if tag != "script":
            return
        self.in_script = True
        src = dict(attrs).get("src") or ""
        self.found |= urlsplit(src)._replace(query="", fragment="").geturl() == bundle

    def handle_endtag(self, tag):
        if tag == "script":
            self.in_script = False

    def handle_data(self, data):
        if not self.in_script:
            return
        self.found |= bool(
            re.search(r"""\bB\s*=\s*['"]""" + re.escape(base) + r"""['"]""", data)
            and re.search(r"""\.src\s*=\s*B\s*\+\s*['"]app\.js\?v=['"]""", data)
            and re.search(r"\.appendChild\s*\(\s*s\s*\)", data)
        )

loader = Loader()
loader.feed(Path(html).read_text(encoding="utf-8"))
if not loader.found:
    sys.exit("The public Tilda page does not reference the expected app.js loader.")
PY
    then
      if verify_bundles "$fresh"; then
        printf 'OK: GitHub Pages built %s, Tilda points to the bundle, and all JavaScript files match byte for byte.\n' "$commit"
        exit 0
      fi
      reason='Pages built the expected commit, but a served JavaScript file is unavailable or still differs.'
    else
      reason='Pages built the expected commit, but the public Tilda loader could not be verified.'
    fi
  fi

  if (( SECONDS >= deadline )); then
    printf 'Release not verified: %s\n' "$reason" >&2
    exit 1
  fi
  printf 'Waiting: %s\n' "$reason" >&2
  remaining=$((deadline - SECONDS))
  sleep "$((poll_seconds < remaining ? poll_seconds : remaining))"
done
