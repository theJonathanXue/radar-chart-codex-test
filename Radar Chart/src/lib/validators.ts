import { MAX_VARIABLES, MIN_VARIABLES } from './constants'
import type { RadarConfig, RadarValidation } from './types'

export const validateConfig = (config: RadarConfig): RadarValidation => {
  if (!Number.isInteger(config.variableCount)) {
    return { isValid: false, variableCountError: 'Variable count must be an integer.' }
  }

  if (config.variableCount < MIN_VARIABLES || config.variableCount > MAX_VARIABLES) {
    return {
      isValid: false,
      variableCountError: `Variable count must be between ${MIN_VARIABLES} and ${MAX_VARIABLES}.`,
    }
  }

  if (config.scaleMode === 'numeric') {
    const { min, max, step } = config.scale
    if (!Number.isFinite(min) || !Number.isFinite(max)) {
      return { isValid: false, scaleError: 'Scale min and max must be valid numbers.' }
    }

    if (max <= min) {
      return { isValid: false, scaleError: 'Scale max must be greater than min.' }
    }

    if (step !== null && step <= 0) {
      return { isValid: false, scaleError: 'Scale step must be greater than 0.' }
    }
  }

  return { isValid: true }
}
