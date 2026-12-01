import { useEffect } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'motion/react'
import type { MotionValue } from 'motion/react'

export type IllustrationTime = MotionValue<number>
export type Point = readonly [number, number]

export function getIllustrationSeek() {
  const parameter = new URLSearchParams(window.location.search).get('at')
  const seek = parameter?.trim() ? Number(parameter) : Number.NaN
  return Number.isFinite(seek) ? seek : undefined
}

export function useIllustrationTime(duration: number, stepTime?: number): IllustrationTime {
  const reducedMotion = useReducedMotion()
  const seek = getIllustrationSeek()
  const heldTime = seek === undefined ? undefined : Math.min(duration, Math.max(0, seek))
  const time = useMotionValue(heldTime ?? stepTime ?? (reducedMotion ? duration : 0))

  useEffect(() => {
    const target = heldTime ?? stepTime ?? duration
    if (heldTime !== undefined || reducedMotion) {
      time.set(target)
      return
    }

    if (stepTime === undefined) time.set(0)
    const difference = Math.abs(target - time.get())
    if (difference === 0) return
    const playback = animate(time, target, { duration: difference / 1000, ease: 'linear' })
    return () => playback.stop()
  }, [duration, heldTime, reducedMotion, stepTime, time])

  return time
}

export function useCue(time: IllustrationTime, from: number, to: number) {
  return useTransform(time, [from, to], [0, 1])
}

export function Cue({
  time, from, to = from + 230, children, className, style, name,
}: {
  time: IllustrationTime
  from: number
  to?: number
  children: ReactNode
  className?: string
  style?: CSSProperties
  name?: string
}) {
  const opacity = useCue(time, from, to)
  return (
    <motion.div className={className} style={{ ...style, opacity }} data-cue={name} initial={false}>
      {children}
    </motion.div>
  )
}

export function DrawLine({
  time, from, to, d, className, name,
}: {
  time: IllustrationTime
  from: number
  to: number
  d: string
  className?: string
  name?: string
}) {
  const pathLength = useCue(time, from, to)
  const opacity = useCue(time, from, from + 1)
  return <motion.path d={d} className={className} style={{ pathLength, opacity }} data-line={name} initial={false} />
}

export function Leader({
  time, from, points, name,
}: {
  time: IllustrationTime
  from: number
  points: readonly Point[]
  name?: string
}) {
  const opacity = useCue(time, from + 90, from + 250)
  const [x, y] = points[0]
  const path = 'M' + points.map((point) => point.join(' ')).join('L')

  return (
    <g className="annotation-leader" data-leader={name}>
      <DrawLine d={path} time={time} from={from} to={from + 360} />
      <motion.circle cx={x} cy={y} r="6" style={{ opacity }} initial={false} />
      <motion.circle cx={x} cy={y} r="2" className="annotation-dot" style={{ opacity }} initial={false} />
    </g>
  )
}
