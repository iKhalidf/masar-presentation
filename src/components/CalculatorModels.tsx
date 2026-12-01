import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'
import { AviationIcon } from './Brochure'
import type { AviationIconName } from './Brochure'
import { slideEase } from './Slide'

type Vector = readonly [x: number, y: number, z: number]
type Faces = readonly [top: string, left: string, right: string]

const axis = Math.sqrt(3) / 2

function project([x, y, z]: Vector) {
  return [(x - y) * axis, (x + y) / 2 - z]
}

const points = (vertices: Vector[]) => vertices.map((v) => project(v).join(',')).join(' ')

function Solid({ at, size, faces }: { at: Vector; size: Vector; faces: Faces }) {
  const [x, y, z] = at
  const [width, depth, height] = size
  const right = x + width
  const front = y + depth
  const top = z + height
  const a: Vector = [x, y, top]
  const b: Vector = [right, y, top]
  const c: Vector = [right, front, top]
  const d: Vector = [x, front, top]
  const e: Vector = [right, y, z]
  const f: Vector = [right, front, z]
  const g: Vector = [x, front, z]

  return (
    <g stroke="#2d5d86" strokeOpacity=".3" strokeWidth="1" strokeLinejoin="round">
      <polygon points={points([d, c, f, g])} fill={faces[1]} />
      <polygon points={points([b, c, f, e])} fill={faces[2]} />
      <polygon points={points([a, b, c, d])} fill={faces[0]} />
    </g>
  )
}

function TopPlane({ height, children }: { height: number; children: ReactNode }) {
  return <g transform={`matrix(${axis} .5 ${-axis} .5 0 ${-height})`}>{children}</g>
}

const tileBase: Faces = ['#bed5e7', '#9fbcd2', '#789dbb']
const tileSurface: Faces = ['url(#calculator-tile)', '#d3e7f1', '#aecadd']
const architecture: Faces = ['#f5fbff', '#c0d6e6', '#91b3cb']
const towers: Faces = ['#f4fafc', '#aecadb', '#83a9c2']
const exposedBuildings: Faces = ['#fbecd1', '#e5c697', '#c6a574']
const footprint = { x: 174, y: 129, rx: 117, ry: 51, angle: -21 }

function inFootprint(x: number, y: number) {
  const angle = (footprint.angle / 180) * Math.PI
  const dx = x - footprint.x
  const dy = y - footprint.y
  const u = dx * Math.cos(angle) + dy * Math.sin(angle)
  const v = -dx * Math.sin(angle) + dy * Math.cos(angle)
  return (u / footprint.rx) ** 2 + (v / footprint.ry) ** 2 <= 1
}

function InputTile({ icon, y }: { icon: AviationIconName; y: number }) {
  return (
    <g transform={`translate(424 ${y - 39})`}>
      <ellipse cx="0" cy="76" rx="113" ry="31" fill="#345f93" opacity=".13" filter="url(#calculator-shadow)" />
      <Solid at={[0, 0, 0]} size={[109, 109, 8]} faces={tileBase} />
      <Solid at={[0, 0, 11]} size={[109, 109, 5]} faces={tileSurface} />
      <TopPlane height={17}>
        <rect x="9" y="9" width="91" height="91" rx="5" fill="none" stroke="#adc8de" strokeWidth="1.2" />
        <g transform="translate(26 26)">
          <AviationIcon name={icon} size={57} className="calculator-tile-icon" />
        </g>
      </TopPlane>
    </g>
  )
}

function EngineCube() {
  const traces = [
    'M -99 -78 l28 16 v24 l43 25',
    'M -88 -33 l29 17 v21 l32 18',
    'M 20 -7 l34 -20 v-25 l37 -22',
    'M 23 23 l56 -32 v-17 l25 -15',
  ]

  return (
    <g transform="translate(837 404)">
      <ellipse cy="99" rx="145" ry="35" fill="#1c489c" opacity=".20" filter="url(#calculator-shadow)" />
      <Solid at={[-9, -9, 0]} size={[157, 157, 9]} faces={['#e3edf9', '#b1c9e7', '#8babd4']} />
      <Solid
        at={[0, 0, 19]}
        size={[139, 139, 144]}
        faces={['url(#calculator-cube-top)', 'url(#calculator-cube-left)', 'url(#calculator-cube-right)']}
      />
      <TopPlane height={163}>
        <rect x="15" y="15" width="109" height="109" rx="4" fill="#a6d3ff" fillOpacity=".10" stroke="#c1e9ff" strokeOpacity=".44" strokeWidth="2" />
        <rect x="25" y="25" width="89" height="89" rx="3" fill="none" stroke="#b3e7ff" strokeOpacity=".26" strokeWidth="1.5" />
      </TopPlane>
      <g fill="none" stroke="#a5d8ff" strokeOpacity=".44" strokeWidth="1.5">
        {traces.map((trace) => <path key={trace} d={trace} />)}
        <circle cx="-99" cy="-78" r="3" fill="#a5d8ff" />
        <circle cx="-27" cy="23" r="3" fill="#a5d8ff" />
        <circle cx="91" cy="-74" r="3" fill="#a5d8ff" />
        <circle cx="23" cy="23" r="3" fill="#a5d8ff" />
      </g>
      <path d="M0 -24V118" stroke="#bfebff" strokeOpacity=".32" strokeWidth="1.4" />
    </g>
  )
}

const buildings = [
  [39, 32, 25, 26, 22], [77, 31, 24, 27, 15], [116, 34, 36, 22, 33],
  [169, 27, 24, 32, 22], [204, 35, 26, 22, 41], [249, 30, 31, 27, 25],
  [41, 76, 34, 20, 18], [90, 74, 19, 28, 31], [128, 80, 25, 19, 22],
  [171, 76, 34, 25, 18], [225, 74, 20, 23, 35], [256, 72, 24, 28, 18],
  [63, 115, 21, 24, 18], [96, 116, 29, 17, 25], [143, 118, 31, 20, 44],
  [191, 114, 21, 28, 24], [227, 117, 31, 21, 30], [268, 119, 13, 19, 19],
  [160, 153, 31, 20, 16], [204, 156, 22, 22, 26], [249, 158, 34, 18, 20],
  [178, 198, 28, 20, 17], [226, 193, 23, 21, 30], [260, 196, 24, 19, 14],
].sort(([x, y], [nextX, nextY]) => x + y - nextX - nextY)

function OutputModel() {
  return (
    <g transform="translate(1390 241)">
      <ellipse cx="35" cy="219" rx="254" ry="51" fill="#345f93" opacity=".15" filter="url(#calculator-shadow)" />
      <Solid at={[0, 0, 0]} size={[304, 237, 20]} faces={['#daeaf2', '#bdd2e4', '#88acc5']} />
      <TopPlane height={21}>
        <rect x="10" y="10" width="284" height="217" rx="3" fill="#eef5f4" stroke="#aac3d4" strokeWidth="1.2" />
        <path d="M13 65h278M13 107h278M13 148h278M151 188h140M30 13v145m49-145v136m53-136v136m83-136v214m46-214v214" fill="none" stroke="#afc5ce" strokeWidth="4" />
        <path d="M13 65h278M13 107h278M13 148h278M151 188h140M30 13v145m49-145v136m53-136v136m83-136v214m46-214v214" fill="none" stroke="#fbfcfd" strokeWidth="2.6" />
        <rect x="19" y="155" width="133" height="57" rx="2" fill="#c5d9e3" />
        <rect x="25" y="180" width="117" height="17" rx="1" fill="#59768f" />
        <path d="M34 188.5h99m-102-5v11m105-11v11" fill="none" stroke="#f8fcff" strokeWidth="1.6" strokeDasharray="5 4" />
        <path d="M114 175v-23h47v-6M36 172h48m-17-14v14" fill="none" stroke="#f8fcff" strokeWidth="3" />
        <g
          fill="#edb35a" fillOpacity=".27" stroke="#bf7b32" strokeOpacity=".65" strokeWidth="1.5"
          transform={`rotate(${footprint.angle} ${footprint.x} ${footprint.y})`}
        >
          {[1, 0.76, 0.49].map((scale) => (
            <ellipse key={scale} cx={footprint.x} cy={footprint.y} rx={footprint.rx * scale} ry={footprint.ry * scale} />
          ))}
        </g>
        <path d="M63 188.5h50q24 0 40-20l82-100" fill="none" stroke="#07808f" strokeWidth="3" strokeLinecap="round" strokeDasharray="6 5" />
      </TopPlane>
      {buildings.map(([x, y, width, depth, height]) => {
        const faces = inFootprint(x + width / 2, y + depth / 2)
          ? exposedBuildings
          : height > 28 ? towers : architecture
        return <Solid key={x + ':' + y} at={[x, y, 21]} size={[width, depth, height]} faces={faces} />
      })}
    </g>
  )
}

function OutputSymbols() {
  return (
    <g stroke="#7b9fb9" strokeWidth="1.2">
      <path d="M1269 214v56m285-53v58" fill="none" strokeDasharray="3 5" />
      <g transform="translate(1269 178)">
        <path d="M-18 0h36v29a18 7 0 0 1 -36 0Z" fill="#bdd5e8" />
        <path d="M-18 10a18 7 0 0 0 36 0m-36 10a18 7 0 0 0 36 0" fill="none" />
        <ellipse rx="18" ry="7" fill="#f3f9fc" />
      </g>
      <g transform="translate(1554 172)">
        <Solid at={[0, 0, 0]} size={[44, 34, 3]} faces={tileBase} />
        <Solid at={[0, 0, 8]} size={[44, 34, 3]} faces={tileSurface} />
        <TopPlane height={12}>
          <path d="M10 10h23m-23 6h17m-17 6h20" fill="none" stroke="#537c9d" strokeWidth="1.5" />
        </TopPlane>
      </g>
    </g>
  )
}

const traces = [
  'M 277 174 H 327',
  'M 277 346 H 327',
  'M 277 518 H 327',
  'M 521 174 H 565 C 633 174 588 364 674 364 H 718',
  'M 521 346 H 583 C 624 346 639 364 674 364',
  'M 521 518 H 565 C 633 518 588 364 674 364',
  'M 955 364 H 1042 C 1094 364 1096 321 1144 321 H 1186',
]

export function CalculatorModels({ icons }: { icons: readonly AviationIconName[] }) {
  const reducedMotion = useReducedMotion()

  return (
    <svg className="calculator-models" viewBox="0 0 1720 654" aria-hidden="true">
      <defs>
        <filter id="calculator-shadow" x="-50%" y="-60%" width="200%" height="220%">
          <feGaussianBlur stdDeviation="12" />
        </filter>
        <linearGradient id="calculator-tile" x2="0" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#ffffff" /><stop offset="1" stopColor="#dcecf7" />
        </linearGradient>
        <linearGradient id="calculator-cube-top" x2=".4" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#70c6ff" /><stop offset=".47" stopColor="#3c8df6" /><stop offset="1" stopColor="#1659ce" />
        </linearGradient>
        <linearGradient id="calculator-cube-left" x2=".65" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#3988ec" /><stop offset="1" stopColor="#174aba" />
        </linearGradient>
        <linearGradient id="calculator-cube-right" x2="1" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#1a5bd1" /><stop offset="1" stopColor="#0b2d73" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="#6596b8" strokeWidth="1.7" strokeLinecap="round">
        {traces.map((trace, index) => (
          <motion.path key={trace} d={trace}
            initial={reducedMotion ? false : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ delay: 0.28 + index * 0.045, duration: 0.8, ease: slideEase }} />
        ))}
        <circle cx="674" cy="364" r="4.5" fill="#f2f9fc" />
        <circle cx="1144" cy="321" r="4.5" fill="#f2f9fc" />
      </g>
      {icons.map((icon, index) => <InputTile key={icon} icon={icon} y={174 + index * 172} />)}
      <EngineCube />
      <OutputSymbols />
      <OutputModel />
    </svg>
  )
}
