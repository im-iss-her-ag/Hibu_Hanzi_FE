// Mực himself. Loaded lazily by Companion; the drawing and the motion live in engine.ts.
import { forwardRef, useImperativeHandle, useLayoutEffect, useRef } from 'react'
import type { FigureHandle, FigureProps } from '../types'
import { Squid, tallness } from './engine'
import './figure.css'

export const Figure = forwardRef<FigureHandle, FigureProps>(function Figure({ size, mood = 'idle', pose = 'stand', outfit = 'scarf', look, className = '' }, ref) {
  const host = useRef<SVGGElement>(null)
  const squid = useRef<Squid | null>(null)
  const x = look?.x
  const y = look?.y

  useLayoutEffect(() => {
    const s = (squid.current = new Squid(host.current!))
    return () => s.destroy()
  }, [])
  useLayoutEffect(() => {
    squid.current!.set({ size, mood, pose, outfit, look: { x: x ?? 0, y: y ?? 0 } })
  }, [size, mood, pose, outfit, x, y])
  useImperativeHandle(ref, () => ({ act: (what) => squid.current?.act(what), drive: (now, dt) => squid.current?.drive(now, dt) }), [])

  // The box is size × size: its bottom edge is the ground, or the edge he sits on.
  const tall = tallness(pose)
  return (
    <svg className={`mf ${className}`} viewBox={`${-tall / 2} ${-tall} ${tall} ${tall}`} width={size} height={size} overflow="visible" aria-hidden="true" focusable="false">
      <g ref={host} />
    </svg>
  )
})
