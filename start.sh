#!/usr/bin/env bash
# Build the static game and serve it in the foreground on $PORT (default 3000).
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$PROJECT_DIR"

PORT="${PORT:-3000}"
export PORT
WEB_DIR="${OPENCODE_WEB_DIR:-/home/runner/work/_temp/omgithub-web}"

timed() {
  local label="$1"
  shift
  printf '[timing] %s\n' "$label" >&2
  /usr/bin/time -p "$@"
}

# Install dependencies when they are missing or the lockfile changed.
if [[ ! -x node_modules/.bin/vite || ! -f node_modules/.package-lock.json || package.json -nt node_modules/.package-lock.json || package-lock.json -nt node_modules/.package-lock.json ]]; then
  if [[ -f package-lock.json ]]; then
    timed npm-ci npm ci --no-audit --no-fund
  else
    timed npm-install npm install --no-audit --no-fund
  fi
fi

# Rebuild only when the built entry point is missing or source files are newer.
needs_build=true
if [[ -f dist/index.html ]]; then
  if ! find src index.html package.json package-lock.json vite.config.js -newer dist/index.html -print -quit 2>/dev/null | grep -q .; then
    needs_build=false
  fi
fi
if [[ "$needs_build" == true ]]; then
  timed npm-build npm run build
fi

# Publish deployment metadata for the worker/controller.
mkdir -p "$WEB_DIR"
timed deployment-output node -e '
const fs = require("node:fs");
const path = require("node:path");
const project = path.resolve(process.argv[1]);
const outputDir = path.resolve(project, "dist");
const webDir = path.resolve(process.argv[2]);
if (!fs.existsSync(path.join(outputDir, "index.html"))) {
  console.error("Missing built entry point: " + path.join(outputDir, "index.html"));
  process.exit(1);
}
fs.mkdirSync(webDir, { recursive: true });
fs.writeFileSync(
  path.join(webDir, "deployment-output.json"),
  JSON.stringify({ project, directory: outputDir }),
);
' "$PROJECT_DIR" "$WEB_DIR"

# Serve the built files in the foreground. Vite's preview server is static-only,
# so a source edit can never remove dist/index.html while a capture is running.
timed serve node node_modules/vite/bin/vite.js preview --host 0.0.0.0 --port "$PORT" --strictPort
