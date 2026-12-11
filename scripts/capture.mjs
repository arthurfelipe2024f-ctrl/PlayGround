import { createRequire } from 'node:module'
import { mkdirSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

const runtime = join(process.env.HOME, '.local/share/omgithub-playwright')
const require = createRequire(join(runtime, 'package.json'))
const { chromium } = require('playwright')

const url = process.env.CAPTURE_URL
const output = process.env.CAPTURE_DIR
const project = resolve(process.env.PROJECT_DIR || process.cwd())

if (!url || !output) {
  console.error('Set CAPTURE_URL and CAPTURE_DIR.')
  process.exit(1)
}

const outputDir = resolve(output)
if (outputDir === project || outputDir.startsWith(project + '/')) {
  console.error('CAPTURE_DIR must be outside the project source: ' + outputDir)
  process.exit(1)
}

const config = JSON.parse(readFileSync(join(runtime, process.platform === 'darwin' ? 'metal.json' : 'linux.json'), 'utf8'))
if (process.platform === 'linux') {
  process.env.DISPLAY ||= ':' + readFileSync(join(runtime, 'display'), 'utf8').trim()
}

mkdirSync(outputDir, { recursive: true })

const transient = (error) => { throw Object.assign(error, { exitCode: 75 }) }
const isTransientHttp = (status) => [408, 425, 429, 500, 502, 503, 504].includes(status)
const sameOrigin = (target) => {
  try { return new URL(target).origin === new URL(url).origin } catch { return false }
}

let browser
try {
  browser = await chromium.launch({ ...config.browser.launchOptions, timeout: 30000 }).catch(transient)

  for (const [name, width, height] of [['desktop', 1440, 900], ['mobile', 390, 844]]) {
    const context = await browser.newContext({
      viewport: { width, height },
      deviceScaleFactor: 1,
      isMobile: name === 'mobile',
      hasTouch: name === 'mobile',
    }).catch(transient)
    const page = await context.newPage().catch(transient)
    page.setDefaultTimeout(30000)

    const failures = []
    page.on('pageerror', (error) => {
      failures.push(error.message)
      console.error(`[${name}] page error: ${error.message}`)
    })
    page.on('console', (message) => {
      if (message.type() === 'error') failures.push(message.text())
    })
    page.on('response', (response) => {
      if (response.status() >= 400 && sameOrigin(response.url())) {
        failures.push(`HTTP ${response.status()}: ${response.url()}`)
      }
    })

    const response = await page.goto(url, { waitUntil: 'load', timeout: 45000 }).catch(transient)
    if (!response) throw Object.assign(new Error('No response loading preview'), { exitCode: 75 })
    if (!response.ok()) {
      const code = isTransientHttp(response.status()) ? 75 : 1
      throw Object.assign(new Error(`HTTP ${response.status()} loading ${url}`), { exitCode: code })
    }

    // Wait for the procedural scene to finish its loading screen and show a menu or the HUD.
    try {
      await page.waitForFunction(() => {
        const loader = document.querySelector('#loader')
        const start = document.querySelector('#start')
        const hud = document.querySelector('#hud')
        const visible = (element) => element && !element.classList.contains('hidden')
        return visible(start) || visible(hud) || !visible(loader)
      }, null, { timeout: 90000 })
    } catch (error) {
      throw Object.assign(new Error(`The app did not finish rendering: ${error.message}`), { exitCode: 1 })
    }

    // Enter gameplay without depending on a clickable overlay; keep the app if it is already playing.
    await page.evaluate(() => {
      const hud = document.querySelector('#hud')
      if (hud && !hud.classList.contains('hidden')) return
      const game = window.__game
      if (game && game.state === 'menu' && typeof game.start === 'function') {
        game.start()
        return
      }
      const button = document.querySelector('#start-btn')
      if (button) button.click()
    })
    await page.waitForFunction(() => {
      const hud = document.querySelector('#hud')
      return (window.__game && window.__game.state === 'play') || (hud && !hud.classList.contains('hidden'))
    }, null, { timeout: 20000 }).catch(() => {})

    // Let the intro camera transition finish and the first scene frames settle.
    await page.waitForTimeout(2600)
    await page.screenshot({ path: join(outputDir, `final-${name}.png`), timeout: 30000 }).catch((error) => {
      if (error.name === 'TimeoutError' || !browser.isConnected()) transient(error)
      throw error
    })

    if (failures.length) {
      throw Object.assign(new Error(`Rendered page reported errors: ${failures.join('; ')}`), { exitCode: 1 })
    }
    await context.close().catch(transient)
    console.log(`Captured ${name} at ${width}x${height}: ${join(outputDir, `final-${name}.png`)}`)
  }
} catch (error) {
  console.error(error)
  process.exitCode = error.exitCode || 1
} finally {
  await browser?.close().catch((error) => {
    console.error(error)
    process.exitCode ||= 75
  })
}
