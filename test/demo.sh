#!/bin/bash
set -eu
cd "$(dirname "$0")/.."
export DSH_HOME=$(mktemp -d)
bash start.sh --no-open > "$DSH_HOME/log" 2>&1 & pid=$!
cleanup(){ kill "$pid" 2>/dev/null || true; wait "$pid" || true; rm -rf -- "$DSH_HOME"; }
trap cleanup EXIT
for i in {1..100}; do if grep -q 'dsh web:' "$DSH_HOME/log"; then break; fi; sleep .2; done
node test/demo.mjs
