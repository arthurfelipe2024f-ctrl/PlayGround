#!/usr/bin/env bash
set -u

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd -P)"
cd "$PROJECT_DIR" || exit 1

run_timed() {
  local label="$1"
  shift
  printf '\n== %s ==\n' "$label"
  /usr/bin/time -p "$@"
}

if [[ -z "${CAPTURE_URL:-}" || -z "${CAPTURE_DIR:-}" ]]; then
  echo "CAPTURE_URL and CAPTURE_DIR are required" >&2
  exit 1
fi

mkdir -p "$CAPTURE_DIR" || exit 1
SESSION="capture-$$"
cleanup() {
  playwright-cli -s="$SESSION" close >/dev/null 2>&1 || true
}
trap cleanup EXIT HUP INT TERM

run_timed 'Open exact capture URL' playwright-cli -s="$SESSION" open "$CAPTURE_URL"
OPEN_STATUS=$?
if [[ $OPEN_STATUS -ne 0 ]]; then
  echo "Browser navigation infrastructure failure" >&2
  exit 75
fi

run_timed 'Wait for rendered app' playwright-cli -s="$SESSION" eval "async () => { const deadline=Date.now()+45000; while(Date.now()<deadline) { await new Promise(r=>setTimeout(r,500)); const c=document.querySelector('canvas'); if(c && c.width>100 && c.height>100 && document.querySelector('#mode')) return {canvas:[c.width,c.height],title:document.title}; } throw new Error('Rendered app did not become ready'); }"
WAIT_STATUS=$?
if [[ $WAIT_STATUS -ne 0 ]]; then
  echo "App rendering or script defect: canvas/UI did not become ready" >&2
  exit 1
fi

run_timed 'Resize desktop viewport' playwright-cli -s="$SESSION" resize 1440 900
[[ $? -eq 0 ]] || exit 75
run_timed 'Capture desktop view' playwright-cli -s="$SESSION" screenshot --filename "$CAPTURE_DIR/final-desktop.png"
[[ $? -eq 0 ]] || exit 75
[[ -s "$CAPTURE_DIR/final-desktop.png" ]] || { echo "Desktop screenshot was not created" >&2; exit 1; }

run_timed 'Resize mobile viewport' playwright-cli -s="$SESSION" resize 390 844
[[ $? -eq 0 ]] || exit 75
run_timed 'Wait for mobile layout' playwright-cli -s="$SESSION" eval "async () => { await new Promise(r=>setTimeout(r,1500)); const phone=document.querySelector('.phone'); const cs=phone && getComputedStyle(phone); if(!cs || cs.display==='none') throw new Error('Mobile controls are not visible'); const c=document.querySelector('canvas'); if(!c || c.width<100 || c.height<100) throw new Error('Mobile canvas is not rendered'); return {phone:cs.display,canvas:[c.width,c.height]}; }"
[[ $? -eq 0 ]] || { echo "Mobile rendering or script defect" >&2; exit 1; }
run_timed 'Capture mobile view' playwright-cli -s="$SESSION" screenshot --filename "$CAPTURE_DIR/final-mobile.png"
[[ $? -eq 0 ]] || exit 75
[[ -s "$CAPTURE_DIR/final-mobile.png" ]] || { echo "Mobile screenshot was not created" >&2; exit 1; }

run_timed 'Verify screenshot files' file "$CAPTURE_DIR/final-desktop.png" "$CAPTURE_DIR/final-mobile.png"
echo "Captured desktop and mobile views in $CAPTURE_DIR"
exit 0
