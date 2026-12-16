#!/bin/bash
set -eu
script="$0"
base=$(dirname "$script")
cli="${DSH_BIN:-/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh}"
if ! test -x "$cli"; then cli=dsh; fi
exec "$cli" web --patch "$base/cordis.patch.yml" "$@" --host 127.0.0.1 --port 0
