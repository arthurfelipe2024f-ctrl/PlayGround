#!/usr/bin/env bash
set -euo pipefail

: "${CAPTURE_URL:?Set CAPTURE_URL to the exact preview URL}"
: "${CAPTURE_DIR:?Set CAPTURE_DIR to the evidence output directory}"
RUNTIME_DIR="${RUNTIME_DIR:-/home/runner/work/_temp/omgithub-runtime}"
PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd -P)"
CAPTURE_DIR="$(realpath -m "$CAPTURE_DIR")"
case "$CAPTURE_DIR/" in
  "$PROJECT_DIR/"*) echo "Capture evidence must be outside the project: $CAPTURE_DIR" >&2; exit 1 ;;
esac

/usr/bin/time -p mkdir -p "$CAPTURE_DIR"
CAPTURE_URL="$CAPTURE_URL" CAPTURE_DIR="$CAPTURE_DIR" PROJECT_DIR="$PROJECT_DIR" \
RUNTIME_DIR="$RUNTIME_DIR" /usr/bin/time -p node --input-type=module - <<'NODE'
import { createRequire } from 'node:module'
import { readFileSync, mkdirSync } from 'node:fs'
import { join, resolve } from 'node:path'

const runtime = join(process.env.HOME, '.local/share/omgithub-playwright')
const require = createRequire(join(runtime, 'package.json'))
const { chromium } = require('playwright')
const config = JSON.parse(readFileSync(join(runtime, process.platform === 'darwin' ? 'metal.json' : 'linux.json'), 'utf8'))
const displayPath = join(runtime, 'display')
if (process.platform === 'linux' && !process.env.DISPLAY) process.env.DISPLAY = ':' + readFileSync(displayPath, 'utf8').trim()
const url = process.env.CAPTURE_URL
const output = resolve(process.env.CAPTURE_DIR)
const project = resolve(process.env.PROJECT_DIR)
const transient = error => Object.assign(error, { exitCode: 75 })
let browser
let exitCode = 0

try {
  const parsed = new URL(url)
  if (!['http:', 'https:'].includes(parsed.protocol)) throw new Error('CAPTURE_URL must use HTTP or HTTPS.')
  mkdirSync(output, { recursive: true })
  if (output === project || output.startsWith(project + '/')) throw new Error('CAPTURE_DIR must be outside the project source.')

  browser = await chromium.launch({ ...config.browser.launchOptions, timeout: 30000 }).catch(error => { throw transient(error) })
  for (const [name, viewport, mobile] of [
    ['desktop', { width: 1440, height: 900 }, false],
    ['mobile', { width: 390, height: 844 }, true]
  ]) {
    const page = await browser.newPage({ viewport, isMobile: mobile, hasTouch: mobile, deviceScaleFactor: 1 }).catch(error => { throw transient(error) })
    page.setDefaultTimeout(25000)
    const failures = []
    page.on('pageerror', error => failures.push(error.message))
    page.on('response', response => {
      if (response.status() >= 400 && new URL(response.url()).origin === parsed.origin) {
        failures.push(`HTTP ${response.status()}: ${response.url()}`)
      }
    })

    let response
    try {
      response = await page.goto(url, { waitUntil: 'load', timeout: 45000 })
    } catch (error) {
      throw transient(new Error(`Navigation failed for ${url}: ${error.message}`))
    }
    if (!response?.ok()) {
      const status = response?.status()
      const error = new Error(`Preview returned HTTP ${status ?? 'no response'}: ${url}`)
      error.exitCode = !status || [408, 425, 429, 500, 502, 503, 504].includes(status) ? 75 : 1
      throw error
    }

    // Confirm the actual game has painted, then enter play before taking evidence.
    try {
      await page.waitForFunction(() => {
        const canvas = document.querySelector('#game')
        const title = document.querySelector('#start h1')
        const button = document.querySelector('#play')
        const style = document.body && getComputedStyle(document.body)
        if (!canvas || !title || !button || !style || style.display === 'none' || style.visibility === 'hidden') return false
        if (!canvas.width || !canvas.height || !title.getBoundingClientRect().width || !button.getBoundingClientRect().width) return false
        try { return canvas.getContext('2d').getImageData(0, 0, 1, 1).data[3] > 0 } catch { return false }
      }, { timeout: 25000 })
    } catch (error) {
      throw new Error(`The game did not render on ${name}: ${error.message}`)
    }
    if (failures.length) throw new Error(`Game JavaScript failed on ${name}: ${failures.join('; ')}`)

    await page.locator('#play').click()
    await page.waitForFunction(() => document.querySelector('#start')?.classList.contains('hidden'), { timeout: 5000 })
    await page.waitForTimeout(500)
    try {
      await page.screenshot({ path: join(output, `final-${name}.png`), fullPage: false, timeout: 30000 })
    } catch (error) {
      throw transient(new Error(`Screenshot failed on ${name}: ${error.message}`))
    }
    await page.close()
    console.log(`Captured ${name}: ${url}`)
  }
} catch (error) {
  console.error(error)
  exitCode = error.exitCode || 1
} finally {
  if (browser) {
    try { await browser.close() }
    catch (error) { console.error(`Browser cleanup failed: ${error.message}`); exitCode ||= 75 }
  }
}
process.exitCode = exitCode
NODE
