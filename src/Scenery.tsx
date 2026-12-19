// Pixel-art cherry blossom tree and sky backdrop, drawn entirely in SVG.

import { useEffect, useRef, useState } from 'react'

const noise = (x: number, y: number) => {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453
  return n - Math.floor(n)
}
const clouds = [
  [55, 41, 18, 10], [65, 31, 21, 13], [84, 24, 22, 13], [102, 19, 24, 14],
  [122, 21, 22, 15], [140, 30, 21, 13], [150, 43, 18, 11], [132, 45, 24, 13],
  [111, 35, 22, 15], [89, 41, 22, 15], [67, 47, 18, 11], [119, 53, 14, 10],
]
const blossomTiles = Array.from({ length: 64 }, (_, y) => Array.from({ length: 171 }, (_, x) => {
  const edge = Math.max(...clouds.map(([cx, cy, rx, ry]) => 1 - ((x - cx) / rx) ** 2 - ((y - cy) / ry) ** 2))
  const a = noise(x >> 1, y >> 1)
  const b = noise(x >> 2, y >> 2)
  if (edge < (a - .45) * .29) return null
  const light = a * .28 + b * .44 + noise(x, y) * .17 + (1 - y / 64) * .27 + edge * .13
  const palette = ['#ad416f', '#ce598b', '#e676a4', '#f493b8', '#ffadc9', '#ffc6db', '#ffe0e9', '#ffeff2']
  return <rect key={`${x}:${y}`} x={x} y={y} width="1" height="1" fill={palette[Math.min(7, Math.max(0, Math.floor((light - .16) * 9.7)))]} />
})).flat()

const petalSpots = [[26, 43], [43, 63], [52, 76], [74, 66], [77, 88], [130, 69], [151, 66], [160, 81], [170, 53], [30, 83], [102, 68], [146, 90], [17, 62], [164, 33], [71, 99]]

// A small cream cat under the tree, drawn one pixel per character.
// It sits facing the viewer when idle (blinking, flicking its tail) and
// turns side-on with a four-frame walk cycle while it moves.
const catColors: Record<string, string> = { o: '#5a2c48', w: '#fff4ea', s: '#f6d2dc', p: '#f39ab8', n: '#d9578a', e: '#3b1f33' }

const sitting = [
  '.o.....o.....',
  '.oo...oo.....',
  '.opooopo.....',
  'owwwwwwwo....',
  'owewwwewo....',
  'owwpnpwwo....',
  'owswwwswo....',
  '.oowwwoo..oo.',
  '.owwwwwo..owo',
  'owwwwwwwo..wo',
  'owswwwswo.owo',
  'owswwwswwwwo.',
  'owwowwowwoo..',
  '.oo.ooo.oo...',
]
const blinking = sitting.map((row, y) => y === 4 ? row.replace(/e/g, 'o') : row)
// Tail tip flicks out to the side.
const flicking = sitting.map((row, y) => [
  null, null, null, null, null, null, null,
  '.oowwwoo.....',
  '.owwwwwo...oo',
  'owwwwwwwo.owo',
  'owswwwswo.owo',
  'owswwwswwwwo.',
  null, null,
][y] ?? row)

// Side view facing right. Rows 0-7 are head, body and tail; the legs are added per frame.
const walkBody = [
  [
    '.o.......o...o..',
    'ow......opo.opo.',
    'ow......owwwwwo.',
    '.ow.....owwwewwo',
    '.owooooowwwwwpno',
    '..owwwwwwwwwwwo.',
    '..owswwwwwswwo..',
    '..owwwwwwwwwwo..',
  ],
  [
    '.........o...o..',
    'oo......opo.opo.',
    'ow......owwwwwo.',
    'ow......owwwewwo',
    '.oooooooowwwwpno',
    '..owwwwwwwwwwwo.',
    '..owswwwwwswwo..',
    '..owwwwwwwwwwo..',
  ],
]
// Leg x positions (back pair, front pair) for each step of the cycle.
const strides = [[3, 6, 9, 12], [2, 5, 10, 13], [3, 6, 9, 12], [4, 7, 8, 11]]
function legRows(xs: number[]) {
  const top = [...'................'], foot = [...'................']
  for (const x of xs) {
    top[x] = 'o'; top[x + 1] = 'w'
    foot[x] = 'o'; foot[x + 1] = 'o'
  }
  return [top.join(''), foot.join('')]
}
const walking = strides.map((xs, i) => [...walkBody[i % 2], ...legRows(xs)])

const toRects = (pixels: string[]) => pixels.flatMap((row, dy) => [...row].map((c, dx) => c === '.' ? null : <rect key={`${dx}:${dy}`} x={dx} y={dy} width="1" height="1" fill={catColors[c]} />))
const sprites = {
  sit: toRects(sitting),
  blink: toRects(blinking),
  flick: toRects(flicking),
  walk: walking.map(toRects),
}

const ground = 104 // y just below the cat's paws
const catMinX = 28
const catMaxX = 143
const catSpeed = 30 // scene pixels per second
const strideLength = 2.5 // pixels travelled per walk frame

function keyDirection(event: KeyboardEvent) {
  if (event.key === 'ArrowLeft') return -1
  if (event.key === 'ArrowRight') return 1
  return 0
}

type CatState = { x: number; facing: number; walking: boolean; frame: number; idle: 'sit' | 'blink' | 'flick' }

// Hold the left/right arrow keys to walk the cat along the meadow.
// Only on the main menu: inside a screen the arrows browse its pages instead.
function Cat({ controllable }: { controllable: boolean }) {
  const [cat, setCat] = useState<CatState>({ x: 55, facing: 1, walking: false, frame: 0, idle: 'sit' })
  const enabled = useRef(controllable)
  useEffect(() => { enabled.current = controllable }, [controllable])

  useEffect(() => {
    const held = new Set<number>()
    let x = 55
    let travelled = 0
    let frame = 0
    let last = 0

    const tick = (time: number) => {
      const dt = Math.min(0.05, (time - last) / 1000)
      last = time
      if (!enabled.current) held.clear()
      const dir = (held.has(1) ? 1 : 0) - (held.has(-1) ? 1 : 0)
      if (dir) {
        const next = Math.min(catMaxX, Math.max(catMinX, x + dir * catSpeed * dt))
        travelled += Math.abs(next - x)
        x = next
        setCat(c => ({ ...c, x: Math.round(x), facing: dir, walking: true, frame: Math.floor(travelled / strideLength) % walking.length }))
      } else {
        setCat(c => c.walking ? { ...c, walking: false } : c)
      }
      frame = held.size ? requestAnimationFrame(tick) : 0
    }

    const down = (event: KeyboardEvent) => {
      if (!enabled.current || event.altKey || event.ctrlKey || event.metaKey) return
      if (event.target instanceof HTMLElement && event.target.closest('input, textarea, select, [contenteditable]')) return
      const dir = keyDirection(event)
      if (!dir) return
      held.add(dir)
      if (!frame) {
        last = performance.now()
        frame = requestAnimationFrame(tick)
      }
    }
    const up = (event: KeyboardEvent) => {
      const dir = keyDirection(event)
      if (!dir) return
      held.delete(dir)
      if (!held.size) setCat(c => ({ ...c, walking: false }))
    }
    const stop = () => {
      held.clear()
      setCat(c => ({ ...c, walking: false }))
    }

    // Idle life: blink every few seconds, and now and then flick the tail.
    let idleTimer = 0
    const idle = () => {
      const action = Math.random() < 0.7 ? 'blink' : 'flick'
      setCat(c => ({ ...c, idle: action }))
      idleTimer = window.setTimeout(() => {
        setCat(c => ({ ...c, idle: 'sit' }))
        idleTimer = window.setTimeout(idle, 2200 + Math.random() * 2800)
      }, action === 'blink' ? 160 : 420)
    }
    idleTimer = window.setTimeout(idle, 2500)

    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    window.addEventListener('blur', stop)
    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(idleTimer)
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
      window.removeEventListener('blur', stop)
    }
  }, [])

  const pixels = cat.walking ? walking[cat.frame] : cat.idle === 'blink' ? blinking : cat.idle === 'flick' ? flicking : sitting
  const rects = cat.walking ? sprites.walk[cat.frame] : sprites[cat.idle]
  const width = pixels[0].length
  const left = cat.x + Math.round((13 - width) / 2)
  const top = ground - pixels.length

  return <g transform={`translate(${left} ${top})`}>
    <g transform={cat.facing < 0 ? `translate(${width} 0) scale(-1 1)` : undefined}>{rects}</g>
  </g>
}

export function Garden({ catControls }: { catControls: boolean }) {
  return <div className="pointer-events-none absolute inset-x-0 top-[7%] h-[41%] md:inset-y-0 md:right-auto md:left-0 md:h-full md:w-1/2 max-[767px]:[@media(max-height:700px)]:top-[4%] max-[767px]:[@media(max-height:700px)]:h-[34%]">
    <svg viewBox="8 0 170 124" role="img" aria-label="Pixel art of a cherry blossom tree on a grassy island, with a small cat sitting underneath" className="block size-full" shapeRendering="crispEdges">
      <defs>
        <clipPath id="meadow"><path d="M42 93H52V89h17v-3h40v1h17v3h15v4h10v5h8v10h-9v5h-16v3H53v-3H35v-5H24V99h9v-3h9z" /></clipPath>
      </defs>
      <path d="M48 15h24v4h8v7h5v8h4v22h-4v8h-5v7h-8v4H48v-4h-8v-7h-5v-8h-4V34h4v-8h5v-7h8z" fill="#fff0dd" />
      <path d="M40 61h42v2H40zM48 69h26v2H48z" fill="#ffdcd2" />
      <g fill="#fff2f5" opacity=".83">
        <path d="M10 38h10v-3h8v-3h10v3h9v3h7v3H10zM138 51h13v-3h9v-3h10v3h7v3h7v3h-46zM2 73h12v-3h7v-3h8v3h10v3h8v3H2z" />
        <path d="M30 18h2v7h-2zM27 21h8v2h-8zM159 15h1v5h-1zM157 17h5v1h-5zM144 77h1v7h-1zM141 80h7v1h-7zM14 52h1v6h-1zM11 54h7v1h-7z" />
      </g>
      <path d="M17 114h15v-3h120v1h16v4h-13v4H30v-2H17z" fill="#e7afcb" opacity=".55" />
      <path d="M24 103h135v7h-7v5h-12v3H44v-3H33v-3h-9z" fill="#8a4e68" />
      <path d="M26 106h131v4h-9v4h-14v2H51v-3H36v-3H26z" fill="#b87684" />
      <g clipPath="url(#meadow)">
        <path d="M20 84h144v35H20z" fill="#a1ad7e" />
        <path d="M22 105h17v3h16v4h80v-3h15v-4h12v12H22z" fill="#687956" />
        <path d="M26 99h19v-3h30v-5h39v3h30v5h12v5h-21v3H52v-3H28z" fill="#b6bc8b" />
        {Array.from({ length: 123 }, (_, i) => {
          const x = 24 + noise(i, 8) * 137 | 0, y = 87 + noise(i, 4) * 27 | 0
          return <rect key={i} x={x} y={y} width={i % 5 + 1} height={i % 8 === 0 ? 2 : 1} fill={['#829063', '#c7ca96', '#eeb0c7', '#f5cad8', '#a3a979'][i % 5]} />
        })}
        <path d="M105 98h16v2h-6v2h12v2h9v2h-9v2h11v3h13v6h-22v-3h-9v-3h-8v-3h-5v-3h-8v-4h6z" fill="#e4b6a2" />
        <path d="M110 102h7v1h-7zM120 107h7v1h-7zM131 112h7v1h-7z" fill="#f0c8ae" />
      </g>
      <path d="M74 99h12v-3h35v3h11v3H78v-1h-4z" fill="#77845e" />
      <path d="M80 99h11v-4h5v-6h2V69h-3v-8h-4v-6h-6v-5h-7v-5h-9v-5h14v4h8v5h7v5h5V37h9v15h-2v9h3v-5h5v-5h7v-6h6v-5h11v5h-8v6h-6v7h-6v6h-5v7h-5v17h2v6h5v3h9v3h-15v-2h-8v2H92v2H80z" fill="#774257" />
      <path d="M99 91h3V64h-3v-7h-5v-6h-5v-4h5v3h6v6h5v12h-1v20h-1v7h-4v3h-6v-2h4v-3h2zM107 87V70h4v-6h4v-5h5v-4h4v-4h4v2h-2v5h-5v5h-5v6h-4v20h2v6h4v2h-6v-4h-4v-6z" fill="#a96779" />
      <path d="M102 76h2v11h-2zM108 67h2v8h-2zM104 92h2v5h-2z" fill="#d28b94" />
      {blossomTiles}
      <Cat controllable={catControls} />
      {catControls && <text x="91.5" y="122.5" textAnchor="middle" fontSize="4.2" className="font-pixel [@media(hover:none)]:hidden" fill="#693352" opacity=".85">← →  to walk the cat</text>}
      {petalSpots.map(([x, y], i) => <g key={i} className="motion-safe:animate-[petal-drift_5s_ease-in-out_infinite]" style={{ animationDelay: `${i * -.64}s` }}><path d={`M${x} ${y}h3v1h-1v1h-2v-1h-1v-1z`} fill={i % 3 === 0 ? '#a94373' : '#e47ea9'} /><path d={`M${x} ${y}h2v1h-2z`} fill="#ffd2e1" /></g>)}
    </svg>
  </div>
}

export function Backdrop() {
  return <svg aria-hidden="true" viewBox="0 0 360 220" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 size-full" shapeRendering="crispEdges">
    <defs>
      <pattern id="sky-grid" width="9" height="9" patternUnits="userSpaceOnUse"><path d="M9 0H0v9" fill="none" stroke="#a85b94" strokeOpacity=".14" strokeWidth=".42" /></pattern>
    </defs>
    <path d="M0 132h11v-5h10v-5h13v-6h11v-5h12v5h11v5h13v6h10v5h12v4h15v-6h13v-5h11v-7h12v-6h11v-7h18v7h13v6h11v7h13v5h15v6h14v-3h14v-6h12v-5h12v-7h17v7h13v5h10v6h14v4h17v83H0z" fill="#e9b5d0" opacity=".75" />
    <path d="M0 155h25v-5h25v-5h29v5h31v5h45v-4h40v-6h39v6h31v4h32v-5h32v-4h31v74H0z" fill="#f0bed2" />
    <path d="M0 171h360v49H0z" fill="#f5c9d9" />
    <path d="M0 0h360v220H0z" fill="url(#sky-grid)" />
    {Array.from({ length: 40 }, (_, i) => <rect key={i} x={noise(i, 10) * 360 | 0} y={noise(i, 11) * 214 | 0} width={i % 4 === 0 ? 3 : 1} height="1" fill={i % 3 === 0 ? '#c674a1' : '#fff0ef'} opacity=".7" />)}
  </svg>
}
