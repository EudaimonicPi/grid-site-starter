'use client'

import { useEffect, useRef } from 'react'
import rough from 'roughjs'

const STROKE = {
  stroke: 'black',
  strokeWidth: 1,
  roughness: 1.15,
  bowing: 1.1,
  fill: 'white',
  seed: 100,
}

const drawIcon = (rc, svg, cellId, color) => {
  const style = { ...STROKE, stroke: color }
  const append = (element) => svg.appendChild(element)
  const line = (x1, y1, x2, y2, extra = {}) => append(rc.line(x1, y1, x2, y2, { ...style, ...extra }))
  const path = (d, extra = {}) => append(rc.path(d, { ...style, ...extra }))
  const ellipse = (x, y, width, height, extra = {}) => append(rc.ellipse(x, y, width, height, { ...style, ...extra }))
  const rect = (x, y, width, height, extra = {}) => append(rc.rectangle(x, y, width, height, { ...style, ...extra }))

  switch (cellId) {
    case 'NW':
      path('M 36 78 C 29 71 26 64 25 55 L 23 41 C 22 35 30 34 32 40 L 36 53 L 34 28 C 34 21 43 20 44 28 L 46 49 L 47 23 C 48 16 57 17 57 24 L 58 49 L 61 29 C 62 22 71 24 70 31 L 69 54 L 74 44 C 77 38 85 42 82 49 L 74 69 C 71 78 64 82 55 82 Z')
      line(18, 26, 11, 19, { strokeWidth: 2 })
      line(14, 39, 6, 38, { strokeWidth: 2 })
      line(22, 15, 19, 7, { strokeWidth: 2 })
      break
    case 'NC':
      rect(17, 22, 66, 58)
      path('M 50 23 C 45 28 43 30 43 36 L 43 78')
      line(25, 38, 37, 38, { strokeWidth: 2 })
      line(25, 48, 37, 48, { strokeWidth: 2 })
      line(57, 38, 75, 38, { strokeWidth: 2 })
      line(57, 48, 75, 48, { strokeWidth: 2 })
      line(57, 58, 73, 58, { strokeWidth: 2 })
      break
    case 'NE':
      path('M 27 73 L 65 27 L 76 37 L 38 82 L 23 87 Z')
      line(65, 27, 76, 37)
      path('M 23 87 L 29 70 L 40 80')
      line(33, 76, 70, 32, { strokeWidth: 1.6 })
      break
    case 'CW':
    case 'CE':
      ellipse(50, 43, 37, 43)
      path('M 39 60 C 43 67 57 67 62 59')
      line(41, 72, 59, 72)
      line(43, 79, 57, 79)
      line(50, 7, 50, 17, { strokeWidth: 2.2 })
      line(17, 40, 27, 43, { strokeWidth: 2.2 })
      line(73, 43, 83, 39, { strokeWidth: 2.2 })
      line(27, 18, 34, 25, { strokeWidth: 2.2 })
      line(67, 25, 75, 17, { strokeWidth: 2.2 })
      break
    case 'CC':
      ellipse(50, 30, 27, 29)
      path('M 25 83 C 27 65 37 57 50 57 C 64 57 74 66 76 83 C 61 91 40 91 25 83 Z')
      path('M 39 63 C 43 71 57 71 62 63')
      break
    case 'SW':
      path('M 49 18 C 29 18 16 32 16 51 C 16 70 30 83 49 82 C 58 82 61 77 57 70 C 54 64 59 60 67 62 C 79 64 85 58 83 48 C 80 30 66 18 49 18 Z')
      ellipse(34, 37, 5, 5, { strokeWidth: 2, fill: color })
      ellipse(48, 29, 5, 5, { strokeWidth: 2, fill: color })
      ellipse(63, 36, 5, 5, { strokeWidth: 2, fill: color })
      ellipse(36, 54, 5, 5, { strokeWidth: 2, fill: color })
      break
    case 'SC':
      path('M 50 12 C 65 26 69 43 66 63 L 50 79 L 34 63 C 31 43 35 26 50 12 Z')
      ellipse(50, 42, 13, 13, { strokeWidth: 2.5 })
      path('M 35 56 C 26 62 23 71 24 78 L 40 69')
      path('M 65 56 C 74 62 77 71 76 78 L 60 69')
      line(43, 78, 40, 88)
      line(57, 78, 60, 88)
      break
    case 'SE':
      rect(15, 27, 70, 49)
      path('M 17 31 L 50 56 L 83 31')
      line(18, 73, 39, 54)
      line(82, 73, 61, 54)
      break
    default:
      path('M 50 14 L 58 41 L 85 50 L 58 58 L 50 86 L 42 58 L 15 50 L 42 41 Z')
  }

  return svg
}

export function SketchIcon({ cellId, dark = false, className }) {
  const svgRef = useRef(null)

  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return
    svg.replaceChildren()
    drawIcon(rough.svg(svg), svg, cellId, dark ? '#fff' : '#111')
  }, [cellId, dark])

  return <svg ref={svgRef} className={className} viewBox="0 0 100 100" aria-hidden="true" focusable="false" />
}

export function RoughPanel({ dark = false, seed = 17, variant = 'cell', className }) {
  const svgRef = useRef(null)

  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return
    svg.replaceChildren()
    const rc = rough.svg(svg)
    const stroke = dark ? '#fff' : '#111'
    const isGrid = variant === 'grid'
    const options = {
      stroke,
      strokeWidth: isGrid ? 2.2 : 1.6,
      roughness: isGrid ? 1.05 : 0.85,
      bowing: isGrid ? 0.9 : 0.65,
      fill: 'none',
      seed,
    }

    if (isGrid) {
      svg.appendChild(rc.polygon([[3, 4], [147, 3], [148, 96], [4, 97]], options))
      svg.appendChild(rc.polygon([[6, 7], [144, 6], [145, 93], [7, 94]], {
        ...options,
        strokeWidth: 0.7,
        strokeOpacity: 0.4,
        roughness: 1.2,
        seed: seed + 1,
      }))
    } else {
      svg.appendChild(rc.polygon([[4, 5], [146, 4], [147, 95], [5, 96]], options))
      svg.appendChild(rc.polygon([[7, 8], [143, 7], [144, 92], [8, 93]], {
        ...options,
        strokeWidth: 0.6,
        strokeOpacity: 0.4,
        roughness: 1.05,
        seed: seed + 1,
      }))
    }
  }, [dark, seed, variant])

  return <svg ref={svgRef} className={className} viewBox="0 0 150 100" preserveAspectRatio="none" aria-hidden="true" focusable="false" />
}
