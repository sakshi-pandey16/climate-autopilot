export function downloadReport(content: string, filename: string): void {
  try {
    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  } catch {
    alert(`Report content:\n\n${content.slice(0, 500)}...`)
  }
}

export function generateReportContent(
  energyUsage: number,
  waterUsage: number,
  co2Saved: number,
  wasteRecycled: number
): string {
  const date = new Date().toLocaleDateString()
  return `CLIMATE AUTOPILOT – SUSTAINABILITY REPORT
Generated: ${date}
==========================================

ENERGY
  Current Usage:    ${energyUsage} kWh
  Baseline:         6,000 kWh
  Savings:          ${Math.round((1 - energyUsage / 6000) * 100)}%

WATER
  Current Usage:    ${waterUsage} L
  Baseline:         15,000 L
  Savings:          ${Math.round((1 - waterUsage / 15000) * 100)}%

CARBON
  CO₂ Saved:        ${co2Saved} kg
  Equivalent Trees: ${Math.round(co2Saved / 21)} trees/year

WASTE
  Recycling Rate:   ${wasteRecycled}%
  Target:           80%

==========================================
Climate Autopilot AI-Powered Control System
`
}
