import { useMemo, useRef } from 'react'
import './App.css'
import { ConfigPanel } from './components/ConfigPanel'
import { ExportButtons } from './components/ExportButtons'
import { RadarChart } from './components/RadarChart'
import { useRadarState } from './hooks/useRadarState'

function App() {
  const { state, validation, setVariableCount, setScaleMode, setScaleValue, setPoint, reset } =
    useRadarState()
  const svgRef = useRef<SVGSVGElement | null>(null)

  const numericRangeLabel = useMemo(() => {
    if (state.config.scaleMode !== 'numeric') {
      return 'Scale: none'
    }

    const { min, max, step } = state.config.scale
    const suffix = step ? ` (step ${step})` : ''
    return `Scale: ${min} to ${max}${suffix}`
  }, [state.config.scale, state.config.scaleMode])

  return (
    <main className="app-shell">
      <section className="panel">
        <h1>Radar Chart Builder</h1>
        <p className="subtitle">Session-only chart editor with SVG and PNG export.</p>
        <ConfigPanel
          config={state.config}
          validation={validation}
          onVariableCountChange={setVariableCount}
          onScaleModeChange={setScaleMode}
          onScaleValueChange={setScaleValue}
          onReset={reset}
        />
      </section>
      <section className="workspace">
        <div className="chart-meta">
          <span>{`Variables: ${state.config.variableCount}`}</span>
          <span>{numericRangeLabel}</span>
        </div>
        <RadarChart config={state.config} points={state.points} onPointChange={setPoint} svgRef={svgRef} />
        <ExportButtons svgRef={svgRef} isDisabled={!validation.isValid} />
      </section>
    </main>
  )
}

export default App
