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

export const serializeSvg = (svg: SVGSVGElement): string => {
  const serializer = new XMLSerializer()
  return serializer.serializeToString(svg)
}

export const exportSvg = (svg: SVGSVGElement, filenameRoot: string) => {
  const data = serializeSvg(svg)
  const blob = new Blob([data], { type: 'image/svg+xml;charset=utf-8' })
  downloadBlob(blob, `${filenameRoot}.svg`)
}
