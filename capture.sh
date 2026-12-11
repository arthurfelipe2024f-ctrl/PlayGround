#!/usr/bin/env bash
# Capture desktop and mobile screenshots of the running app.
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$PROJECT_DIR"

: "${CAPTURE_URL:?Set CAPTURE_URL to the exact app URL to capture.}"
: "${CAPTURE_DIR:?Set CAPTURE_DIR to a directory outside the project source.}"
export PROJECT_DIR CAPTURE_URL CAPTURE_DIR

timed() {
  local label="$1"
  shift
  printf '[timing] %s\n' "$label" >&2
  /usr/bin/time -p "$@"
}

timed capture-dir mkdir -p "$CAPTURE_DIR"
timed capture node scripts/capture.mjs
