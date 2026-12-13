import Modal from '@/components/ui/Modal'
import formatCOP from '@/utils/format'

function ConfirmarVentaModal({
  open,
  onClose,
  carrito = [],
  total,
  loading,
  onConfirmar,
}) {
  return (
    <Modal open={open} onClose={onClose} title="Confirmar venta">
      <div className="op-confirm-list">
        {carrito.map((item) => (
          <div key={item.id_producto}>
            <span>{item.nombre}</span>
            <span>× {item.cantidad}</span>
          </div>
        ))}
      </div>

      <div className="op-total">
        <span className="op-total-label">Total</span>
        <strong className="op-total-amount">{formatCOP(total)}</strong>
      </div>

      <button
        type="button"
        className="op-btn-primary"
        onClick={onConfirmar}
        disabled={loading}
      >
        {loading ? 'Guardando…' : 'Confirmar venta'}
      </button>
    </Modal>
  )
}

export default ConfirmarVentaModal