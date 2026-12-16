#!/bin/bash
set -eu
cd "$(dirname "$0")"
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
export DSH_HOME="$HOME/.dsh-lab2-demo"
mkdir -p "$DSH_HOME"
exec bash start.sh "$@"
