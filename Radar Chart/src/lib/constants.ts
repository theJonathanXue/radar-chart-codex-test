import type { RadarConfig } from './types'

export const MIN_VARIABLES = 3
export const MAX_VARIABLES = 24
export const DEFAULT_VARIABLES = 5
export const DEFAULT_POINT_VALUE = 0.5
export const DEFAULT_SCALE_MIN = 0
export const DEFAULT_SCALE_MAX = 100
export const DEFAULT_SCALE_STEP = 5
export const GRID_RING_COUNT = 5
export const CHART_SIZE = 620
export const CHART_PADDING = 64

export const DEFAULT_CONFIG: RadarConfig = {
  variableCount: DEFAULT_VARIABLES,
  scaleMode: 'none',
  scale: {
    min: DEFAULT_SCALE_MIN,
    max: DEFAULT_SCALE_MAX,
    step: DEFAULT_SCALE_STEP,
  },
}
