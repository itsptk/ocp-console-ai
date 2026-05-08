export type MetricPoint = { x: number; y: number }

export function buildMemorySeries(podId: string, n = 24): MetricPoint[] {
  const s = hashSeed(`${podId}:mem`) % 1000
  return Array.from({ length: n }, (_, i) => {
    const x = i + 1
    const base = 90 + (s % 3) * 0.25
    const wobble = Math.sin(i * 0.35 + s * 0.008) * 2.2 + Math.cos(i * 0.22) * 0.9
    return { x, y: Math.min(97.5, Math.max(86, base + wobble - i * 0.04)) }
  })
}

/** More variation like reference CPU chart */
export function buildCpuSeries(podId: string, n = 24): MetricPoint[] {
  const s = hashSeed(`${podId}:cpu`) % 1000
  return Array.from({ length: n }, (_, i) => {
    const x = i + 1
    const spike = i >= 8 && i <= 15 ? Math.sin((i - 8) * 0.8) * 0.9 : 0
    const wobble = Math.sin(i * 1.05 + s * 0.03) * 0.55 + Math.cos(i * 0.62) * 0.28
    return { x, y: Math.min(7.85, Math.max(5.35, 6.15 + wobble + spike + (s % 5) * 0.015)) }
  })
}

export function buildFilesystemSeries(podId: string, n = 24): MetricPoint[] {
  const s = hashSeed(`${podId}:fs`) % 1000
  return Array.from({ length: n }, (_, i) => {
    const x = i + 1
    const base = 122 + (s % 4)
    const wobble = Math.sin(i * 0.38 + s * 0.012) * 10
    return { x, y: Math.min(168, Math.max(92, base + wobble)) }
  })
}

export function buildNetworkInSeries(podId: string, n = 24): MetricPoint[] {
  const s = hashSeed(`${podId}:net`) % 1000
  return Array.from({ length: n }, (_, i) => {
    const x = i + 1
    const burst = i >= 9 && i <= 15 ? 0.42 + Math.sin((i - 9) * 0.55) * 0.35 : 0
    const wobble = Math.sin(i * 0.58 + s * 0.018) * 0.12
    return { x, y: Math.min(1.78, Math.max(0.06, 0.18 + wobble + burst)) }
  })
}

function hashSeed(id: string): number {
  let h = 0
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) | 0
  return Math.abs(h)
}
