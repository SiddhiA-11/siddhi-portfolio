import gsap from 'gsap'
import { BOXES } from '../data/boxes'

const CLAW_OFFSET = 14

const clamp = (value, min, max) => Math.max(min, Math.min(max, value))

/**
 * Computes resting 3D box coordinates and centered open-box target dimensions
 * for the current stage size.
 */
export function computeLayout(stageWidth, stageHeight) {
  const mobile = stageWidth < 700
  const baseWidth = mobile
    ? Math.min(170, stageWidth * 0.44)
    : clamp(stageWidth * (stageWidth < 1100 ? 0.27 : 0.215), 150, 310)
  const heightRatio = mobile ? 0.7 : 0.6
  const depthRatio = mobile ? 0.66 : 0.62

  const homes = BOXES.map((box) => {
    const [xNorm, yNorm, rx, ry, rz] = mobile ? box.mobile : box.desktop
    const W = baseWidth * (mobile ? Math.min(1, box.scale + 0.15) : box.scale)
    const H = W * heightRatio
    const D = W * depthRatio
    const padX = W * 0.6

    return {
      x: clamp(xNorm * stageWidth, padX, stageWidth - padX),
      y: clamp(yNorm * stageHeight, 0, stageHeight - H * 0.45),
      W,
      H,
      D,
      rx,
      ry,
      rz,
      p: mobile ? 1000 : 1400,
    }
  })

  const selW = mobile ? stageWidth * 0.94 : Math.min(760, stageWidth * 0.92)
  const selH = mobile
    ? stageHeight * 0.56
    : Math.min(selW * 0.62, stageHeight * 0.56)
  const selD = mobile ? selW * 0.3 : Math.min(selW * 0.42, 300)
  const restDrop = mobile ? 78 : 92
  const selPivot = restDrop + 8

  const sel = {
    x: stageWidth / 2,
    y: selPivot + CLAW_OFFSET + selH / 2,
    W: selW,
    H: selH,
    D: selD,
    rx: -7,
    ry: -11,
    rz: 0,
    p: mobile ? 2600 : 3600,
  }

  const minTop = Math.min(...homes.map((home) => home.y - home.H * 0.75))
  const travelY = Math.max(restDrop, minTop - 46)

  return {
    mobile,
    sW: stageWidth,
    sH: stageHeight,
    homes,
    sel,
    selPivot,
    restDrop,
    travelY,
  }
}

const getClawDropForHome = (home) => home.y - home.H / 2 - CLAW_OFFSET

function createCubicBezier(x1, y1, x2, y2) {
  const cx = 3 * x1
  const bx = 3 * (x2 - x1) - cx
  const ax = 1 - cx - bx
  const cy = 3 * y1
  const by = 3 * (y2 - y1) - cy
  const ay = 1 - cy - by

  const sampleX = (t) => ((ax * t + bx) * t + cx) * t
  const sampleY = (t) => ((ay * t + by) * t + cy) * t
  const sampleDerivativeX = (t) => (3 * ax * t + 2 * bx) * t + cx

  return (x) => {
    if (x <= 0) return 0
    if (x >= 1) return 1
    let t = x
    for (let i = 0; i < 8; i++) {
      const err = sampleX(t) - x
      if (Math.abs(err) < 1e-5) break
      const dx = sampleDerivativeX(t)
      if (Math.abs(dx) < 1e-6) break
      t -= err / dx
    }
    return sampleY(t)
  }
}

const clawEase = createCubicBezier(0.55, 0, 0.25, 1)

function sampleCubicBezierPoint(p0, p1, p2, p3, t) {
  const u = 1 - t
  return [
    u * u * u * p0[0] +
      3 * u * u * t * p1[0] +
      3 * u * t * t * p2[0] +
      t * t * t * p3[0],
    u * u * u * p0[1] +
      3 * u * u * t * p1[1] +
      3 * u * t * t * p2[1] +
      t * t * t * p3[1],
  ]
}

/**
 * Generates SVG paths for the pink coiled cable and alternating coil highlights
 * based on current vertical cable length and horizontal swing sway.
 */
export function computeCablePaths(cableLength, sway) {
  const start = [22, -6]
  const mid = [40 + sway * 0.5, cableLength + 34]
  const end = [20, cableLength + 18]
  const halfLen = cableLength * 0.5

  const points = []
  for (let i = 0; i <= 50; i++) {
    points.push(
      sampleCubicBezierPoint(
        start,
        [22 + sway, halfLen],
        [40 + sway, cableLength - 30],
        mid,
        i / 50
      )
    )
  }
  for (let i = 1; i <= 24; i++) {
    points.push(
      sampleCubicBezierPoint(
        mid,
        [40 + sway * 0.4, cableLength + 52],
        [32, cableLength + 36],
        end,
        i / 24
      )
    )
  }

  const cumulative = [0]
  for (let i = 1; i < points.length; i++) {
    cumulative.push(
      cumulative[i - 1] +
        Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1])
    )
  }

  const totalLen = cumulative[cumulative.length - 1]
  let coilA = ''
  let coilB = ''
  let base = `M${points[0][0].toFixed(1)} ${points[0][1].toFixed(1)}`
  for (let i = 1; i < points.length; i += 2) {
    base += `L${points[i][0].toFixed(1)} ${points[i][1].toFixed(1)}`
  }

  let stepIdx = 0
  let ptr = 1
  for (let dist = 0; dist < totalLen; dist += 5.2, stepIdx++) {
    while (ptr < cumulative.length - 1 && cumulative[ptr] < dist) {
      ptr++
    }
    const curr = points[ptr]
    const prev = points[Math.max(0, ptr - 1)]
    let tx = curr[0] - prev[0]
    let ty = curr[1] - prev[1]
    const mag = Math.hypot(tx, ty) || 1
    tx /= mag
    ty /= mag

    const nx = -ty
    const ny = tx
    const radius = 5.6
    const slant = 2.6
    const seg = `M${(curr[0] - nx * radius).toFixed(1)} ${(
      curr[1] -
      ny * radius
    ).toFixed(1)}L${(curr[0] + nx * radius + tx * slant).toFixed(1)} ${(
      curr[1] +
      ny * radius +
      ty * slant
    ).toFixed(1)}`

    if (stepIdx % 2) {
      coilB += seg
    } else {
      coilA += seg
    }
  }

  return { base, a: coilA, b: coilB }
}

/**
 * Coordinates GSAP timelines, CSS 3D variables, and per-frame cable physics
 * for the mechanical claw and all seven boxes.
 */
export class ClawEngine {
  constructor(stageEl, hooks) {
    this.stage = stageEl
    this.hooks = hooks
    this.boxes = []
    this.claw = {
      x: 0,
      drop: 90,
      open: 1,
      target: null,
      holding: null,
      sway: 0,
    }
    this.layout = null
    this.current = null
    this.pending = undefined
    this.busy = false
    this.dirty = true
    this.layoutDirty = false
    this.lastX = 0
    this.destroyed = false

    this.mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    this.reduced = this.mq.matches
    this.onMotionChange = (e) => {
      this.reduced = e.matches
    }
    this.mq.addEventListener?.('change', this.onMotionChange)

    const qClaw = (name) => stageEl.querySelector(`[data-claw="${name}"]`)
    this.el = {
      root: qClaw('root'),
      rod: qClaw('rod'),
      hub: qClaw('hub'),
      prongs: qClaw('prongs'),
      cableBase: qClaw('cableBase'),
      cableA: qClaw('cableA'),
      cableB: qClaw('cableB'),
      armL: qClaw('armL'),
      armR: qClaw('armR'),
    }

    BOXES.forEach((_, idx) => {
      const pos = stageEl.querySelector(`[data-box="${idx}"]`)
      const content = pos.querySelector('[data-content]')
      const heading = pos.querySelector('[data-heading]')
      this.boxes.push({
        pos,
        content,
        heading,
        z: 0,
        s: {
          x: 0,
          y: 0,
          W: 100,
          H: 60,
          D: 60,
          rx: 0,
          ry: 0,
          rz: 0,
          p: 1400,
          dl: 0,
          dr: 0,
          sh: 1,
        },
      })
    })

    this.frame = () => {
      if (this.destroyed) return
      const claw = this.claw
      const vx = claw.x - this.lastX
      this.lastX = claw.x

      const targetSway = this.reduced ? 0 : clamp(-vx * 2.4, -26, 26)
      const prevSway = claw.sway
      claw.sway += (targetSway - claw.sway) * 0.14
      if (Math.abs(claw.sway - prevSway) > 0.01) {
        this.dirty = true
      }

      if (!this.dirty) return
      this.dirty = false

      if (claw.holding !== null) {
        const held = this.boxes[claw.holding].s
        held.x = claw.x
        held.y = claw.drop + CLAW_OFFSET + held.H / 2
      }

      this.boxes.forEach((box) => this.renderBox(box))
      this.renderClaw()
    }

    this.measure()
    this.ro = new ResizeObserver(() => this.relayout())
    this.ro.observe(stageEl)
    gsap.ticker.add(this.frame)
    this.boxes.forEach((box) => gsap.set(box.content, { autoAlpha: 0 }))
  }

  destroy() {
    this.destroyed = true
    this.ro.disconnect()
    this.mq.removeEventListener?.('change', this.onMotionChange)
    gsap.ticker.remove(this.frame)
    gsap.killTweensOf(this.claw)
    this.boxes.forEach((box) => {
      gsap.killTweensOf(box.s)
      gsap.killTweensOf(box.content)
      gsap.killTweensOf(box.content.querySelectorAll('[data-reveal]'))
    })
  }

  dur(seconds) {
    return this.reduced ? 0.001 : seconds
  }

  measure() {
    const rect = this.stage.getBoundingClientRect()
    this.layout = computeLayout(
      Math.max(280, rect.width),
      Math.max(400, rect.height)
    )
    this.applyRest()
  }

  applyRest() {
    const layout = this.layout
    this.boxes.forEach((box, idx) => {
      if (idx !== this.current) {
        Object.assign(box.s, layout.homes[idx])
        box.z = 10 + Math.round(layout.homes[idx].y)
        box.s.dl = 0
        box.s.dr = 0
        box.s.sh = 1
      }
    })

    if (this.current !== null) {
      const activeBox = this.boxes[this.current]
      Object.assign(activeBox.s, layout.sel)
      activeBox.s.dl = 1
      activeBox.s.dr = 1
      this.claw.x = layout.sel.x
      this.claw.drop = layout.selPivot
    } else if (this.claw.target === null) {
      this.claw.x = layout.sW / 2
      this.claw.drop = layout.restDrop
    }

    this.dirty = true
  }

  relayout() {
    if (this.busy) {
      this.layoutDirty = true
      return
    }
    this.measure()
  }

  extent(boxIndex) {
    const boxState = this.boxes[boxIndex].s
    const rad = (boxState.ry * Math.PI) / 180
    return (
      (Math.abs(Math.cos(rad)) * boxState.W +
        Math.abs(Math.sin(rad)) * boxState.D) /
        2 +
      3
    )
  }

  renderBox(box) {
    const s = box.s
    const style = box.pos.style
    style.transform = `translate3d(${s.x.toFixed(2)}px,${s.y.toFixed(2)}px,0)`
    style.setProperty('--W', `${s.W.toFixed(2)}px`)
    style.setProperty('--H', `${s.H.toFixed(2)}px`)
    style.setProperty('--D', `${s.D.toFixed(2)}px`)
    style.setProperty('--rx', `${s.rx}deg`)
    style.setProperty('--ry', `${s.ry}deg`)
    style.setProperty('--rz', `${s.rz}deg`)
    style.setProperty('--dl', `${s.dl}`)
    style.setProperty('--dr', `${s.dr}`)
    style.setProperty('--sh', `${s.sh}`)
    style.perspective = `${s.p}px`
    style.zIndex = `${box.z}`
  }

  renderClaw() {
    const claw = this.claw
    const el = this.el
    const spread =
      (claw.target !== null ? this.extent(claw.target) : 38) + 30 * claw.open
    const hubTop = claw.drop - 52

    el.root.style.transform = `translate3d(${claw.x.toFixed(2)}px,0,0)`
    el.rod.style.height = `${Math.max(0, hubTop + 4)}px`
    el.hub.style.transform = `translate3d(-30px,${hubTop.toFixed(2)}px,0)`
    el.prongs.style.transform = `translate3d(0,${claw.drop.toFixed(2)}px,0)`

    const reach = 34 + spread * 0.08
    const armPath = `M-14 2C${-14 - spread * 0.5} -6 ${-spread - 6} ${
      reach * 0.2
    } ${-spread} ${reach * 0.6}S${-spread + 1} ${reach + 4} ${-spread + 9} ${
      reach + 8
    }`
    const armRotate = `rotate(${(16 * claw.open).toFixed(2)} -14 2)`

    el.armL.setAttribute('transform', armRotate)
    el.armR.setAttribute('transform', `scale(-1 1) ${armRotate}`)
    ;[el.armL, el.armR].forEach((arm) => {
      arm.querySelectorAll('path').forEach((p) => p.setAttribute('d', armPath))
    })

    const cable = computeCablePaths(hubTop, claw.sway)
    el.cableBase.setAttribute('d', cable.base)
    el.cableA.setAttribute('d', cable.a)
    el.cableB.setAttribute('d', cable.b)
  }

  run(buildTimeline) {
    if (this.destroyed) return Promise.resolve()
    return new Promise((resolve) => {
      const tl = gsap.timeline({
        onUpdate: () => {
          this.dirty = true
        },
        onComplete: () => {
          this.dirty = true
          resolve()
        },
      })
      buildTimeline(tl)
      if (tl.duration() === 0) resolve()
    })
  }

  request(boxId) {
    if (!this.busy && boxId === this.current) return
    this.pending = boxId
    if (!this.busy) {
      this.loop()
    }
  }

  async loop() {
    this.busy = true
    while (this.pending !== undefined && !this.destroyed) {
      const nextId = this.pending
      this.pending = undefined
      if (nextId === this.current) continue

      if (nextId === null) {
        if (this.current !== null) {
          await this.release(this.current, true)
        }
      } else {
        await this.select(nextId)
      }
    }
    this.busy = false
    if (this.layoutDirty && !this.destroyed) {
      this.layoutDirty = false
      this.measure()
    }
  }

  async select(boxId) {
    if (this.current !== null) {
      await this.release(this.current, false)
    }
    if (this.destroyed) return

    const layout = this.layout
    const box = this.boxes[boxId]
    const home = layout.homes[boxId]
    const claw = this.claw

    this.hooks.onActive(boxId)
    claw.target = boxId

    await this.run((tl) => {
      tl.to(claw, { open: 1, duration: this.dur(0.2) }, 0)
      tl.to(
        claw,
        {
          x: home.x,
          drop: layout.travelY,
          duration: this.dur(0.75),
          ease: clawEase,
        },
        0
      )
    })
    if (this.destroyed) return

    await this.run((tl) => {
      tl.to(claw, {
        drop: getClawDropForHome(home),
        duration: this.dur(0.56),
        ease: clawEase,
      })
      tl.to(claw, {
        open: 0,
        duration: this.dur(0.24),
        ease: 'power2.in',
      })
    })
    if (this.destroyed) return

    claw.holding = boxId
    this.current = boxId
    box.z = 2000

    const sel = layout.sel
    await this.run((tl) => {
      tl.to(
        claw,
        {
          x: sel.x,
          drop: layout.selPivot,
          duration: this.dur(0.95),
          ease: clawEase,
        },
        0
      )
      tl.to(
        box.s,
        {
          W: sel.W,
          H: sel.H,
          D: sel.D,
          rx: sel.rx,
          ry: sel.ry,
          rz: sel.rz,
          p: sel.p,
          sh: 0.25,
          duration: this.dur(0.95),
          ease: clawEase,
        },
        0
      )
    })
    if (this.destroyed) return

    await this.run((tl) => {
      tl.to(
        box.s,
        {
          dl: 1,
          duration: this.dur(0.75),
          ease: 'back.out(1.6)',
        },
        0
      )
      tl.to(
        box.s,
        {
          dr: 1,
          duration: this.dur(0.75),
          ease: 'back.out(1.6)',
        },
        0.07
      )
    })
    if (this.destroyed) return

    const revealEls = box.content.querySelectorAll('[data-reveal]')
    gsap.set(box.content, { autoAlpha: 1 })
    this.hooks.onOpen(boxId)

    await this.run((tl) => {
      tl.fromTo(
        revealEls,
        {
          autoAlpha: 0,
          y: this.reduced ? 0 : 18,
        },
        {
          autoAlpha: 1,
          y: 0,
          duration: this.dur(0.5),
          stagger: this.reduced ? 0 : 0.06,
          ease: 'power2.out',
        },
        0
      )
    })
    if (this.destroyed) return

    box.heading?.focus({ preventScroll: true })
  }

  async release(boxId, returnToRest = false) {
    const layout = this.layout
    const box = this.boxes[boxId]
    const home = layout.homes[boxId]
    const claw = this.claw

    this.hooks.onOpen(null)

    await this.run((tl) => {
      tl.to(
        box.content,
        {
          autoAlpha: 0,
          duration: this.dur(0.3),
        },
        0
      )
      tl.to(
        box.s,
        {
          dl: 0,
          dr: 0,
          duration: this.dur(0.45),
          ease: 'power2.inOut',
        },
        0
      )
    })
    if (this.destroyed) return

    await this.run((tl) => {
      tl.to(
        claw,
        {
          x: home.x,
          drop: getClawDropForHome(home),
          duration: this.dur(0.85),
          ease: clawEase,
        },
        0
      )
      tl.to(
        box.s,
        {
          W: home.W,
          H: home.H,
          D: home.D,
          rx: home.rx,
          ry: home.ry,
          rz: home.rz,
          p: home.p,
          sh: 1,
          duration: this.dur(0.85),
          ease: clawEase,
        },
        0
      )
    })
    if (this.destroyed) return

    await this.run((tl) => {
      tl.to(claw, {
        open: 1,
        duration: this.dur(0.24),
      })
    })
    if (this.destroyed) return

    claw.holding = null
    Object.assign(box.s, home)
    box.s.dl = 0
    box.s.dr = 0
    box.s.sh = 1
    box.z = 10 + Math.round(home.y)
    this.current = null
    claw.target = null
    this.hooks.onActive(null)
    this.dirty = true

    if (returnToRest && this.pending === undefined && !this.destroyed) {
      await this.run((tl) => {
        tl.to(claw, {
          x: layout.sW / 2,
          drop: layout.restDrop,
          duration: this.dur(0.55),
          ease: clawEase,
        })
      })
      if (!this.destroyed && this.pending === undefined) {
        this.hooks.onClose?.()
      }
    }
  }
}
