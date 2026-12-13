function OperationSummary({
  title = 'Resumen',
  label = 'Total',
  value,
  formatMoney,
  submitLabel = 'Guardar',
  loading = false,
  disabled = false,
  submitType = 'submit',
  onClick,
  hint,
}) {
  return (
    <div className="op-card op-summary">
      <h3 className="op-card-title">{title}</h3>

      {hint && <p className="op-summary-hint">{hint}</p>}

      <div className="op-total">
        <span className="op-total-label">{label}</span>
        <strong className="op-total-amount">{formatMoney(value)}</strong>
      </div>

      <button
        type={submitType}
        className="op-btn-primary"
        onClick={onClick}
        disabled={loading || disabled}
      >
        {loading ? 'Guardando…' : submitLabel}
      </button>
    </div>
  )
}

export default OperationSummary