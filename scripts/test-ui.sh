#!/usr/bin/env bash
# Run browser tests against the checked-in bundle. Never rebuild it here.
set -euo pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$root"

if [[ ! -s docs/app.js ]]; then
  printf '%s\n' 'docs/app.js is missing or empty; test:ui does not build it.' >&2
  exit 1
fi

if [[ -n ${CHROME:-} && ! -x "$CHROME" ]]; then
  printf 'CHROME is not an executable file: %s\n' "$CHROME" >&2
  exit 1
fi

mkdir -p site
cp docs/*.js docs/icon-*.png tests/ui/tilda-sim.html site/

failed=0
for suite in desktop_layout_test.py meal_reminder_test.py food_delete_test.py reminder_settings_test.py appearance_test.py startup_test.py password_reset_test.py ui_test.py products_test.py films_test.py dashboard_test.py deeds_test.py health_test.py dashboard_order_test.py mobile_header_test.py; do
  printf '\n== %s ==\n' "$suite"
  if ! python3 "tests/ui/$suite"; then
    failed=1
  fi
done
exit "$failed"
