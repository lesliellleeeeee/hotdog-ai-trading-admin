export function formatCny(value: number): string {
  const fixed = Number.isFinite(value) ? value : 0
  const str = fixed.toLocaleString('zh-CN', { minimumFractionDigits: 0, maximumFractionDigits: 2 })
  return `¥${str}`
}

export function formatNumber(value: number): string {
  const fixed = Number.isFinite(value) ? value : 0
  return fixed.toLocaleString('zh-CN')
}

export function formatPercent(value: number, digits = 2): string {
  const fixed = Number.isFinite(value) ? value : 0
  return `${fixed.toFixed(digits)}%`
}

export function formatSignedPercent(value: number, digits = 1): string {
  const fixed = Number.isFinite(value) ? value : 0
  const sign = fixed > 0 ? '+' : ''
  return `${sign}${fixed.toFixed(digits)}%`
}

export function clamp(n: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, n))
}

export function toJsonPretty(value: unknown): string {
  try {
    return JSON.stringify(value, null, 2)
  } catch {
    return String(value)
  }
}
