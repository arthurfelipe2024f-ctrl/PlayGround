#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="${PROJECT_DIR:-$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)}"
cd "$PROJECT_DIR"
PROJECT_DIR="$(pwd -P)"
PORT="${PORT:-3000}"
OPENCODE_WEB_DIR="${OPENCODE_WEB_DIR:-/home/runner/work/_temp/omgithub-web}"
OUT_DIR="$PROJECT_DIR/dist"

[[ "$PORT" =~ ^[0-9]+$ ]] || { echo "PORT must be numeric: $PORT" >&2; exit 1; }
[[ -f "$PROJECT_DIR/index.html" ]] || { echo "Missing static entry point: $PROJECT_DIR/index.html" >&2; exit 1; }

# This project is a dependency-free static Canvas game; copying its entry point is the build.
/usr/bin/time -p mkdir -p "$OUT_DIR" "$OPENCODE_WEB_DIR"
/usr/bin/time -p install -m 644 "$PROJECT_DIR/index.html" "$OUT_DIR/index.html"
if [[ -d "$PROJECT_DIR/assets" ]]; then
  /usr/bin/time -p cp -a "$PROJECT_DIR/assets" "$OUT_DIR/"
fi
PROJECT_DIR="$PROJECT_DIR" OUT_DIR="$OUT_DIR" OPENCODE_WEB_DIR="$OPENCODE_WEB_DIR" \
  /usr/bin/time -p python3 -c 'import json, os; p=os.path.realpath(os.environ["PROJECT_DIR"]); d=os.path.realpath(os.environ["OUT_DIR"]); w=os.path.join(os.environ["OPENCODE_WEB_DIR"],"deployment-output.json"); json.dump({"project":p,"directory":d},open(w,"w"))'

# Keep the static server in the foreground so the controller can monitor its lifecycle.
/usr/bin/time -p python3 -m http.server "$PORT" --bind 0.0.0.0 --directory "$OUT_DIR"
