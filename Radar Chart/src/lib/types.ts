export type ScaleMode = 'none' | 'numeric'

export interface NumericScale {
  min: number
  max: number
  step: number | null
}

export interface RadarConfig {
  variableCount: number
  scaleMode: ScaleMode
  scale: NumericScale
}

export interface RadarChartState {
  config: RadarConfig
  points: number[]
}

export interface RadarValidation {
  isValid: boolean
  variableCountError?: string
  scaleError?: string
}
