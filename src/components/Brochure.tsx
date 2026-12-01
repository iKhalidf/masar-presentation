import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'
import { Reveal, SlideHeading, slideEase } from './Slide'

export const imagePath = (name: string) => import.meta.env.BASE_URL + 'images/' + name + '.webp'

const iconPaths = {
  plane: 'M25 20V7c0-4 6-4 6 0v13l17 10v5l-17-5v10l6 5v4l-9-3-9 3v-4l6-5V30L8 35v-5z',
  route: 'M8 44h9c8 0 11-6 13-13l2-8c2-8 7-12 16-12M42 5l6 6-6 6M11 38v12',
  fuel: 'M28 6c7 12 15 19 15 30a15 15 0 0 1-30 0c0-11 8-18 15-30ZM20 36a8 8 0 0 0 7 8',
  carbon: 'M17 23l11-7 11 7v13l-11 7-11-7Zm11-7V9m11 14 7-4m-29 4-7-4m18 24v6',
  noise: 'M8 42h40M12 37l16-12 16 12M21 42v-5h14v5m-14-19a10 10 0 0 1 14 0m-20-7a18 18 0 0 1 26 0m-32-6a26 26 0 0 1 38 0',
  grid: 'M8 8h27v32H8zM17 8v32m9-32v32M8 19h27M8 29h27m1 20h13v-7a6.5 6.5 0 0 0-13 0Zm11-21a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0Z',
  calendar: 'M8 13h40v36H8zm0 11h40M18 7v12M38 7v12M16 32h3m8 0h3m8 0h3m-25 8h3m8 0h3m8 0h3',
  report: 'M14 6h19l9 9v35H14Zm19 0v9h9M21 23h14m-14 7h14m-14 7h8',
  target: 'M47 27a19 19 0 1 1-19-19m11 20a11 11 0 1 1-11-11m0 12L48 9m-8 0h8v8',
  question: 'M9 12h38v26H29l-10 8v-8H9zm15 9c0-6 10-6 10 0 0 4-5 4-5 8m0 4h.1',
  sun: 'M28 17a11 11 0 1 0 0 22 11 11 0 0 0 0-22ZM28 5v6m0 34v6M5 28h6m34 0h6M12 12l4 4m24 24 4 4m0-32-4 4M16 40l-4 4',
  moon: 'M36 9a19 19 0 1 0 12 25A17 17 0 0 1 36 9Z',
  scale: 'M10 44V12m0 32h38M12 39l13-12 8 4 13-16m-7 0h7v7',
} as const

export type AviationIconName = keyof typeof iconPaths

export function AviationIcon({ name, className, size }: { name: AviationIconName; className?: string; size?: number }) {
  return (
    <svg className={className ?? 'aviation-icon'} width={size} height={size} viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <path d={iconPaths[name]} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Arrow({ external = false }: { external?: boolean }) {
  return (
    <svg className="editorial-arrow" viewBox="0 0 48 28" fill="none" aria-hidden="true">
      <path
        d={external ? 'M14 23 36 5M23 5h13v13' : 'M2 14h43m-10-9 10 9-10 9'}
        stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
      />
    </svg>
  )
}

export function SlideLink({ href, children }: { href: string; children: ReactNode }) {
  return <a className="slide-link" href={href} target="_blank" rel="noreferrer">{children}<Arrow external /></a>
}

export function StatStrip({ stats }: { stats: readonly { value: ReactNode; label: ReactNode }[] }) {
  return (
    <dl className="stat-strip">
      {stats.map(({ value, label }, index) => (
        <div key={index}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}

export function Chapter({
  title, description, image, alt, theme,
}: {
  title: string
  description: string
  image: string
  alt: string
  theme: 'city' | 'runway' | 'control'
}) {
  const reducedMotion = useReducedMotion()

  return (
    <div className={'brochure chapter chapter--' + theme}>
      <div className="chapter-copy">
        <SlideHeading>{title}</SlideHeading>
        <Reveal delay={0.17}><p>{description}</p></Reveal>
      </div>
      <div className="chapter-image">
        <motion.img
          src={imagePath(image)} alt={alt}
          initial={reducedMotion ? false : { scale: 1.035 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: slideEase }}
        />
      </div>
    </div>
  )
}
