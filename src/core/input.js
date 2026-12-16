import { clamp } from './utils.js';

const TOUCH_ACTS = ['sprint', 'shoot', 'interact', 'jump', 'phone', 'map'];

export class Input {
  constructor(dom) {
    this.dom = dom;
    this.keys = new Set();
    this.pressedKeys = new Set();
    this.mouse = { dx: 0, dy: 0, down: false, right: false, wheel: 0 };
    this.touch = { x: 0, y: 0, lookX: 0, lookY: 0, active: false };
    this.touchActs = new Set();
    this.touchPressed = new Set();
    this.isTouch = matchMedia('(pointer: coarse)').matches;
    this.locked = false;
    this.enabled = true;
    this.onKey = null;
    this._bindKeyboard();
    this._bindMouse();
    this._bindTouch();
    this._bindGamepad();
  }

  _bindKeyboard() {
    addEventListener('keydown', (e) => {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT' || e.target.tagName === 'TEXTAREA')) return;
      if (['Space', 'Tab', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
      if (!this.keys.has(e.code)) this.pressedKeys.add(e.code);
      this.keys.add(e.code);
      this.onKey?.(e.code);
    });
    addEventListener('keyup', (e) => { this.keys.delete(e.code); });
    addEventListener('blur', () => { this.keys.clear(); this.mouse.down = false; this.mouse.right = false; });
  }

  _bindMouse() {
    const c = this.dom;
    c.addEventListener('mousedown', (e) => {
      if (!this.enabled) return;
      if (e.button === 0) this.mouse.down = true;
      if (e.button === 2) this.mouse.right = true;
      if (e.button === 0 && !this.isTouch && !this.locked) this.lockPointer();
    });
    addEventListener('mouseup', (e) => {
      if (e.button === 0) this.mouse.down = false;
      if (e.button === 2) this.mouse.right = false;
    });
    c.addEventListener('contextmenu', (e) => e.preventDefault());
    addEventListener('mousemove', (e) => {
      if (!this.enabled) return;
      if (this.locked || this.mouse.down) {
        this.mouse.dx += e.movementX || 0;
        this.mouse.dy += e.movementY || 0;
      }
    });
    addEventListener('wheel', (e) => { this.mouse.wheel += Math.sign(e.deltaY); }, { passive: true });
    document.addEventListener('pointerlockchange', () => {
      this.locked = document.pointerLockElement === this.dom;
      if (!this.locked) this.mouse.down = false;
    });
  }

  lockPointer() {
    if (this.isTouch) return;
    try { this.dom.requestPointerLock?.(); } catch { /* ignore */ }
  }
  unlockPointer() {
    if (document.pointerLockElement) document.exitPointerLock();
  }

  _bindTouch() {
    const joy = document.getElementById('joystick');
    const stick = document.getElementById('stick');
    const look = document.getElementById('touch-look');
    if (!joy || !look) return;
    let joyId = null, lookId = null, joyC = { x: 0, y: 0 };

    const joyStart = (e) => {
      const t = e.changedTouches ? e.changedTouches[0] : e;
      joyId = t.identifier ?? 'mouse';
      const r = joy.getBoundingClientRect();
      joyC = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
      joyMove(e);
      e.preventDefault();
    };
    const joyMove = (e) => {
      if (joyId === null) return;
      const touches = e.changedTouches ? [...e.changedTouches] : [e];
      const t = touches.find((x) => (x.identifier ?? 'mouse') === joyId);
      if (!t) return;
      let dx = t.clientX - joyC.x, dy = t.clientY - joyC.y;
      const max = 48;
      const len = Math.hypot(dx, dy);
      if (len > max) { dx *= max / len; dy *= max / len; }
      this.touch.x = dx / max;
      this.touch.y = dy / max;
      this.touch.active = true;
      if (stick) stick.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
      e.preventDefault();
    };
    const joyEnd = () => {
      joyId = null; this.touch.x = 0; this.touch.y = 0; this.touch.active = false;
      if (stick) stick.style.transform = 'translate(-50%,-50%)';
    };
    joy.addEventListener('touchstart', joyStart, { passive: false });
    joy.addEventListener('touchmove', joyMove, { passive: false });
    joy.addEventListener('touchend', joyEnd);
    joy.addEventListener('touchcancel', joyEnd);
    joy.addEventListener('mousedown', joyStart);
    addEventListener('mousemove', (e) => { if (joyId === 'mouse') joyMove(e); });
    addEventListener('mouseup', () => { if (joyId === 'mouse') joyEnd(); });

    let lastLook = null;
    look.addEventListener('touchstart', (e) => {
      const t = e.changedTouches[0];
      lookId = t.identifier; lastLook = { x: t.clientX, y: t.clientY };
      e.preventDefault();
    }, { passive: false });
    look.addEventListener('touchmove', (e) => {
      const t = [...e.changedTouches].find((x) => x.identifier === lookId);
      if (!t || !lastLook) return;
      this.touch.lookX += (t.clientX - lastLook.x) * 1.6;
      this.touch.lookY += (t.clientY - lastLook.y) * 1.6;
      lastLook = { x: t.clientX, y: t.clientY };
      e.preventDefault();
    }, { passive: false });
    const lookEnd = () => { lookId = null; lastLook = null; };
    look.addEventListener('touchend', lookEnd);
    look.addEventListener('touchcancel', lookEnd);

    for (const btn of document.querySelectorAll('.tbtn')) {
      const act = btn.dataset.act;
      const on = (e) => {
        e.preventDefault();
        if (!this.touchActs.has(act)) this.touchPressed.add(act);
        this.touchActs.add(act);
        btn.classList.add('active');
      };
      const off = (e) => { e.preventDefault(); this.touchActs.delete(act); btn.classList.remove('active'); };
      btn.addEventListener('touchstart', on, { passive: false });
      btn.addEventListener('touchend', off);
      btn.addEventListener('touchcancel', off);
      btn.addEventListener('mousedown', on);
      btn.addEventListener('mouseup', off);
    }
  }

  _bindGamepad() {
    addEventListener('gamepadconnected', () => {
      this.gamepad = true;
      this.onGamepad?.();
    });
  }

  get pad() {
    const pads = navigator.getGamepads?.() || [];
    return pads[0] || null;
  }

  // Movement axes in screen space: x right, y forward
  moveAxes() {
    let x = 0, y = 0;
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) y += 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) y -= 1;
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) x -= 1;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) x += 1;
    x += this.touch.x; y -= this.touch.y;
    const p = this.pad;
    if (p) {
      const dz = (v) => Math.abs(v) < 0.16 ? 0 : v;
      x += dz(p.axes[0] || 0); y -= dz(p.axes[1] || 0);
      if (p.buttons[14]?.pressed) x -= 1;
      if (p.buttons[15]?.pressed) x += 1;
      if (p.buttons[12]?.pressed) y += 1;
      if (p.buttons[13]?.pressed) y -= 1;
    }
    const len = Math.hypot(x, y);
    if (len > 1) { x /= len; y /= len; }
    return { x, y };
  }

  isDown(...codes) { return codes.some((c) => this.keys.has(c)); }
  wasPressed(...codes) { return codes.some((c) => this.pressedKeys.has(c)); }
  touchDown(a) { return this.touchActs.has(a); }
  touchWasPressed(a) { return this.touchPressed.has(a); }

  sprint() {
    return this.keys.has('ShiftLeft') || this.keys.has('ShiftRight') || this.touchActs.has('sprint')
      || (this.pad?.buttons[10]?.pressed ?? false);
  }

  fire() { return this.mouse.down || this.touchActs.has('shoot') || (this.pad?.buttons[7]?.pressed ?? false); }
  aim() { return this.mouse.right || (this.pad?.buttons[6]?.pressed ?? false); }

  takeLook() {
    const p = this.pad;
    let dx = this.mouse.dx, dy = this.mouse.dy;
    dx += this.touch.lookX; dy += this.touch.lookY;
    if (p) {
      const rx = Math.abs(p.axes[2] || 0) > .18 ? p.axes[2] : 0;
      const ry = Math.abs(p.axes[3] || 0) > .18 ? p.axes[3] : 0;
      dx += rx * 14; dy += ry * 14;
    }
    this.mouse.dx = 0; this.mouse.dy = 0;
    this.touch.lookX = 0; this.touch.lookY = 0;
    return { dx, dy };
  }

  endFrame() {
    this.pressedKeys.clear();
    this.touchPressed.clear();
    this.mouse.wheel = 0;
  }
}

export function isMobileViewport() {
  return matchMedia('(pointer: coarse)').matches || innerWidth < 820;
}

export { TOUCH_ACTS };
