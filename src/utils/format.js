// Formato monetario único para toda la aplicación (COP / es-CO).
const copFormatter = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
})

// Los valores no numéricos se muestran como "—" para no inventar datos.
export const formatCOP = (value) => {
  if (value === null || value === undefined || value === '') return '—'

  const number = Number(value)
  if (!Number.isFinite(number)) return '—'

  return copFormatter.format(number)
}

export default formatCOP