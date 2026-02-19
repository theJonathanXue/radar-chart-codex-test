import { useMemo, useReducer } from 'react'
import { DEFAULT_CONFIG, DEFAULT_POINT_VALUE, MAX_VARIABLES, MIN_VARIABLES } from '../lib/constants'
import { clamp } from '../lib/geometry'
import { snapNormalizedToStep } from '../lib/scale'
import type { RadarChartState, RadarValidation, ScaleMode } from '../lib/types'
import { validateConfig } from '../lib/validators'

type ScaleField = 'min' | 'max' | 'step'

type Action =
  | { type: 'setVariableCount'; value: number }
  | { type: 'setScaleMode'; value: ScaleMode }
  | { type: 'setScaleValue'; field: ScaleField; value: number | null }
  | { type: 'setPoint'; axisIndex: number; value: number }
  | { type: 'reset' }

const buildInitialState = (): RadarChartState => ({
  config: DEFAULT_CONFIG,
  points: Array.from({ length: DEFAULT_CONFIG.variableCount }, () => DEFAULT_POINT_VALUE),
})

const resizePoints = (points: number[], nextCount: number): number[] => {
  const count = Math.max(MIN_VARIABLES, Math.min(MAX_VARIABLES, nextCount))
  if (count === points.length) {
    return points
  }

  if (count < points.length) {
    return points.slice(0, count)
  }

  return [...points, ...Array.from({ length: count - points.length }, () => DEFAULT_POINT_VALUE)]
}

const reducer = (state: RadarChartState, action: Action): RadarChartState => {
  switch (action.type) {
    case 'setVariableCount': {
      const nextCount = Math.round(action.value)
      return {
        ...state,
        config: { ...state.config, variableCount: nextCount },
        points: resizePoints(state.points, nextCount),
      }
    }
    case 'setScaleMode':
      return { ...state, config: { ...state.config, scaleMode: action.value } }
    case 'setScaleValue': {
      const nextScale = { ...state.config.scale, [action.field]: action.value }
      return { ...state, config: { ...state.config, scale: nextScale } }
    }
    case 'setPoint': {
      const nextPoints = [...state.points]
      let normalized = clamp(action.value, 0, 1)
      if (state.config.scaleMode === 'numeric' && state.config.scale.step) {
        normalized = snapNormalizedToStep(normalized, state.config.scale)
      }

      nextPoints[action.axisIndex] = normalized
      return { ...state, points: nextPoints }
    }
    case 'reset':
      return buildInitialState()
    default:
      return state
  }
}

export interface RadarStateApi {
  state: RadarChartState
  validation: RadarValidation
  setVariableCount: (value: number) => void
  setScaleMode: (mode: ScaleMode) => void
  setScaleValue: (field: ScaleField, value: number | null) => void
  setPoint: (axisIndex: number, value: number) => void
  reset: () => void
}

export const useRadarState = (): RadarStateApi => {
  const [state, dispatch] = useReducer(reducer, undefined, buildInitialState)
  const validation = useMemo(() => validateConfig(state.config), [state.config])

  return {
    state,
    validation,
    setVariableCount: (value) => dispatch({ type: 'setVariableCount', value }),
    setScaleMode: (value) => dispatch({ type: 'setScaleMode', value }),
    setScaleValue: (field, value) => dispatch({ type: 'setScaleValue', field, value }),
    setPoint: (axisIndex, value) => dispatch({ type: 'setPoint', axisIndex, value }),
    reset: () => dispatch({ type: 'reset' }),
  }
}
