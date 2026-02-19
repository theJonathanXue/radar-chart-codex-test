import { useMemo, useState, type PointerEvent, type RefObject } from 'react'
import { CHART_PADDING, CHART_SIZE, GRID_RING_COUNT } from '../lib/constants'
import { getAxisAngles, polarToCartesian, projectPointToAxis, type Point2D } from '../lib/geometry'
import { normalizedToNumeric } from '../lib/scale'
import type { RadarConfig } from '../lib/types'

interface RadarChartProps {
  config: RadarConfig
  points: number[]
  onPointChange: (axisIndex: number, value: number) => void
  svgRef: RefObject<SVGSVGElement | null>
}

const CENTER: Point2D = { x: CHART_SIZE / 2, y: CHART_SIZE / 2 }
const RADIUS = CHART_SIZE / 2 - CHART_PADDING

const pointerToSvgPoint = (svg: SVGSVGElement, clientX: number, clientY: number): Point2D => {
  const rect = svg.getBoundingClientRect()
  const x = ((clientX - rect.left) / rect.width) * CHART_SIZE
  const y = ((clientY - rect.top) / rect.height) * CHART_SIZE
  return { x, y }
}

export const RadarChart = ({ config, points, onPointChange, svgRef }: RadarChartProps) => {
  const [dragIndex, setDragIndex] = useState<number | null>(null)
  const angles = useMemo(() => getAxisAngles(config.variableCount), [config.variableCount])

  const handlePointerMove = (event: PointerEvent<SVGSVGElement>) => {
    if (dragIndex === null || !svgRef.current) {
      return
    }

    const svgPoint = pointerToSvgPoint(svgRef.current, event.clientX, event.clientY)
    const normalized = projectPointToAxis(CENTER, svgPoint, angles[dragIndex], RADIUS)
    onPointChange(dragIndex, normalized)
  }

  const polygonPoints = angles
    .map((angle, i) => {
      const point = polarToCartesian(CENTER, points[i] * RADIUS, angle)
      return `${point.x},${point.y}`
    })
    .join(' ')

  return (
    <svg
      ref={svgRef}
      className="radar-svg"
      viewBox={`0 0 ${CHART_SIZE} ${CHART_SIZE}`}
      onPointerMove={handlePointerMove}
      onPointerUp={() => setDragIndex(null)}
      onPointerLeave={() => setDragIndex(null)}
    >
      <rect x={0} y={0} width={CHART_SIZE} height={CHART_SIZE} fill="#f9fbff" />

      {Array.from({ length: GRID_RING_COUNT }, (_, i) => {
        const normalized = (i + 1) / GRID_RING_COUNT
        const ringPoints = angles
          .map((angle) => {
            const point = polarToCartesian(CENTER, normalized * RADIUS, angle)
            return `${point.x},${point.y}`
          })
          .join(' ')

        return <polygon key={`ring-${i}`} points={ringPoints} className="grid-ring" />
      })}

      {angles.map((angle, axisIndex) => {
        const edge = polarToCartesian(CENTER, RADIUS, angle)
        return <line key={`axis-${axisIndex}`} x1={CENTER.x} y1={CENTER.y} x2={edge.x} y2={edge.y} className="axis-line" />
      })}

      {config.scaleMode === 'numeric'
        ? Array.from({ length: GRID_RING_COUNT }, (_, i) => {
            const normalized = (i + 1) / GRID_RING_COUNT
            const value = normalizedToNumeric(normalized, config.scale)
            const labelPos = polarToCartesian(CENTER, normalized * RADIUS, -Math.PI / 2)

            return (
              <text key={`label-${i}`} x={labelPos.x + 8} y={labelPos.y} className="ring-label">
                {Math.round(value * 100) / 100}
              </text>
            )
          })
        : null}

      <polygon points={polygonPoints} className="data-fill" />

      {angles.map((angle, axisIndex) => {
        const handle = polarToCartesian(CENTER, points[axisIndex] * RADIUS, angle)
        return (
          <g key={`handle-${axisIndex}`}>
            <circle
              cx={handle.x}
              cy={handle.y}
              r={16}
              className="handle-hit"
              onPointerDown={(event) => {
                setDragIndex(axisIndex)
                event.currentTarget.setPointerCapture(event.pointerId)
              }}
            />
            <circle cx={handle.x} cy={handle.y} r={6} className="handle-visible" />
          </g>
        )
      })}
    </svg>
  )
}
