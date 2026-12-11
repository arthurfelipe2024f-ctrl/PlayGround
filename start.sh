#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd -P)"
BUILD_DIR="$PROJECT_DIR/dist"
PORT="${PORT:-3000}"
DEPLOYMENT_FILE="/home/runner/work/_temp/omgithub-web/deployment-output.json"

run_timed() {
  local label="$1"
  shift
  printf '\n== %s ==\n' "$label"
  /usr/bin/time -p "$@"
}

cd "$PROJECT_DIR"
[[ "$PORT" =~ ^[0-9]+$ ]] || { echo "PORT must be numeric: $PORT" >&2; exit 1; }

run_timed 'Install project dependencies' npm install --no-audit --no-fund
run_timed 'Build static project' npm run build
run_timed 'Create deployment metadata directory' mkdir -p "$(dirname "$DEPLOYMENT_FILE")"
run_timed 'Write deployment metadata' node -e 'const fs=require("node:fs"); const path=require("node:path"); const project=process.cwd(); const directory=path.resolve(project,"dist"); fs.writeFileSync(process.argv[1], JSON.stringify({project,directory}, null, 2)+"\n")' "$DEPLOYMENT_FILE"

[[ -f "$BUILD_DIR/index.html" ]] || { echo "Built static entry point is missing: $BUILD_DIR/index.html" >&2; exit 1; }
echo "Serving $BUILD_DIR on port $PORT"
run_timed 'Serve built application' python3 -m http.server "$PORT" --bind 0.0.0.0 --directory "$BUILD_DIR"
