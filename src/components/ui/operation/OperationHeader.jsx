import { ArrowLeft } from 'lucide-react'

function OperationHeader({ title, subtitle, onBack, backLabel = 'Volver' }) {
  return (
    <div className="op-header">
      <div>
        <h1 className="pg-title">{title}</h1>
        <p className="pg-sub">{subtitle}</p>
      </div>

      <button type="button" className="op-btn-back" onClick={onBack}>
        <ArrowLeft size={16} aria-hidden="true" />
        {backLabel}
      </button>
    </div>
  )
}

export default OperationHeader