import { MAX_VARIABLES, MIN_VARIABLES } from '../lib/constants'
import type { RadarConfig, RadarValidation, ScaleMode } from '../lib/types'

interface ConfigPanelProps {
  config: RadarConfig
  validation: RadarValidation
  onVariableCountChange: (value: number) => void
  onScaleModeChange: (mode: ScaleMode) => void
  onScaleValueChange: (field: 'min' | 'max' | 'step', value: number | null) => void
  onReset: () => void
}

export const ConfigPanel = ({
  config,
  validation,
  onVariableCountChange,
  onScaleModeChange,
  onScaleValueChange,
  onReset,
}: ConfigPanelProps) => {
  return (
    <div className="config-panel">
      <label>
        Variable count
        <input
          type="number"
          min={MIN_VARIABLES}
          max={MAX_VARIABLES}
          step={1}
          value={config.variableCount}
          onChange={(event) => onVariableCountChange(Number(event.target.value))}
        />
      </label>
      {validation.variableCountError ? <p className="validation">{validation.variableCountError}</p> : null}

      <fieldset className="mode-group">
        <legend>Scale mode</legend>
        <label className="inline">
          <input
            type="radio"
            name="scaleMode"
            checked={config.scaleMode === 'none'}
            onChange={() => onScaleModeChange('none')}
          />
          None
        </label>
        <label className="inline">
          <input
            type="radio"
            name="scaleMode"
            checked={config.scaleMode === 'numeric'}
            onChange={() => onScaleModeChange('numeric')}
          />
          Numeric
        </label>
      </fieldset>

      {config.scaleMode === 'numeric' ? (
        <div className="numeric-grid">
          <label>
            Min
            <input
              type="number"
              value={config.scale.min}
              onChange={(event) => onScaleValueChange('min', Number(event.target.value))}
            />
          </label>
          <label>
            Max
            <input
              type="number"
              value={config.scale.max}
              onChange={(event) => onScaleValueChange('max', Number(event.target.value))}
            />
          </label>
          <label>
            Step (optional)
            <input
              type="number"
              min={0}
              step="any"
              value={config.scale.step ?? ''}
              onChange={(event) =>
                onScaleValueChange('step', event.target.value === '' ? null : Number(event.target.value))
              }
            />
          </label>
          {validation.scaleError ? <p className="validation">{validation.scaleError}</p> : null}
        </div>
      ) : null}
      <button type="button" onClick={onReset}>
        Reset session
      </button>
    </div>
  )
}
