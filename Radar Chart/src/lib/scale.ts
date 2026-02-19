import { clamp } from './geometry'
import type { NumericScale } from './types'

export const snapNormalizedToStep = (normalized: number, scale: NumericScale): number => {
  const rawValue = normalizedToNumeric(normalized, scale)
  if (!scale.step) {
    return normalized
  }

  const stepsFromMin = Math.round((rawValue - scale.min) / scale.step)
  const snappedRaw = scale.min + stepsFromMin * scale.step
  return numericToNormalized(snappedRaw, scale)
}

export const normalizedToNumeric = (normalized: number, scale: NumericScale): number => {
  const safe = clamp(normalized, 0, 1)
  return scale.min + safe * (scale.max - scale.min)
}

export const numericToNormalized = (value: number, scale: NumericScale): number => {
  const denom = scale.max - scale.min
  if (denom <= 0) {
    return 0
  }

  return clamp((value - scale.min) / denom, 0, 1)
}
