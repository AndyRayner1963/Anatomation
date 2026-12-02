#!/usr/bin/env bash
# Runs the content checker, then the browser tests, against a private server on a free port.
set -u
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
status=0
echo "== Content check =="
python3 "$ROOT/tools/check_content.py" || status=1
PORT=""
for p in $(seq 8780 8799); do
  if ! (exec 3<>/dev/tcp/127.0.0.1/$p) 2>/dev/null; then PORT=$p; break; fi
done
[ -z "$PORT" ] && { echo "No free port in 8780-8799"; exit 1; }
python3 -m http.server "$PORT" --bind 127.0.0.1 --directory "$ROOT/docs" >/dev/null 2>&1 &
SERVER=$!
trap 'kill $SERVER 2>/dev/null' EXIT
for i in $(seq 1 50); do curl -s -o /dev/null "http://127.0.0.1:$PORT/index.html" && break; sleep 0.1; done
echo; echo "== Browser tests (port $PORT) =="
python3 "$ROOT/tests/browser_tests.py" "http://127.0.0.1:$PORT/" ${1:+"$1"} || status=1
echo; echo "== Offline test =="
python3 "$ROOT/tests/test_offline.py" || status=1
echo; [ $status -eq 0 ] && echo "ALL PASSED" || echo "FAILED"
exit $status
