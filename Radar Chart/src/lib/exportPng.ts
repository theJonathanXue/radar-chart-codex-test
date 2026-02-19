import { serializeSvg } from './exportSvg'

const downloadBlob = (blob: Blob, filename: string) => {
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  URL.revokeObjectURL(url)
}

const svgToImage = (dataUrl: string): Promise<HTMLImageElement> =>
  new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = (error) => reject(error)
    img.src = dataUrl
  })

export const exportPng = async (svg: SVGSVGElement, filenameRoot: string): Promise<void> => {
  const serialized = serializeSvg(svg)
  const encoded = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(serialized)}`
  const image = await svgToImage(encoded)
  const viewBox = svg.viewBox.baseVal
  const width = viewBox.width || svg.clientWidth
  const height = viewBox.height || svg.clientHeight

  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height

  const ctx = canvas.getContext('2d')
  if (!ctx) {
    throw new Error('Canvas context unavailable.')
  }

  ctx.drawImage(image, 0, 0, width, height)
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'))
  if (!blob) {
    throw new Error('Unable to create PNG.')
  }

  downloadBlob(blob, `${filenameRoot}.png`)
}
