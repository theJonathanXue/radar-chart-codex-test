export interface Point2D {
  x: number
  y: number
}

export const clamp = (value: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, value))

export const getAxisAngles = (count: number): number[] => {
  const step = (Math.PI * 2) / count
  const start = -Math.PI / 2
  return Array.from({ length: count }, (_, i) => start + i * step)
}

export const polarToCartesian = (center: Point2D, radius: number, angle: number): Point2D => ({
  x: center.x + Math.cos(angle) * radius,
  y: center.y + Math.sin(angle) * radius,
})

export const projectPointToAxis = (
  center: Point2D,
  pointer: Point2D,
  axisAngle: number,
  radius: number,
): number => {
  const axisUnitX = Math.cos(axisAngle)
  const axisUnitY = Math.sin(axisAngle)
  const pointerX = pointer.x - center.x
  const pointerY = pointer.y - center.y
  const projection = pointerX * axisUnitX + pointerY * axisUnitY
  return clamp(projection / radius, 0, 1)
}
