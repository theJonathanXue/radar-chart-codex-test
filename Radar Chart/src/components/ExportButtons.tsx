import type { RefObject } from 'react'
import { exportPng } from '../lib/exportPng'
import { exportSvg } from '../lib/exportSvg'

interface ExportButtonsProps {
  svgRef: RefObject<SVGSVGElement | null>
  isDisabled: boolean
}

const timestamp = (): string => {
  const now = new Date()
  const parts = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0'),
    '-',
    String(now.getHours()).padStart(2, '0'),
    String(now.getMinutes()).padStart(2, '0'),
    String(now.getSeconds()).padStart(2, '0'),
  ]
  return `radar-chart-${parts.join('')}`
}

export const ExportButtons = ({ svgRef, isDisabled }: ExportButtonsProps) => {
  const doExportSvg = () => {
    if (!svgRef.current) {
      return
    }

    exportSvg(svgRef.current, timestamp())
  }

  const doExportPng = async () => {
    if (!svgRef.current) {
      return
    }

    try {
      await exportPng(svgRef.current, timestamp())
    } catch (error) {
      // Keep a minimal UX for now; alert is enough for MVP.
      alert(error instanceof Error ? error.message : 'Failed to export PNG.')
    }
  }

  return (
    <div className="export-actions">
      <button type="button" disabled={isDisabled} onClick={doExportSvg}>
        Export SVG
      </button>
      <button type="button" disabled={isDisabled} onClick={doExportPng}>
        Export PNG
      </button>
    </div>
  )
}
