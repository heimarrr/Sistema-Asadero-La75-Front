import { X } from 'lucide-react'
import formatCOP from '@/utils/format'

function VentaDetalleModal({ open, onClose, ventaDetalle }) {
  if (!open) return null

  const detalles = ventaDetalle?.detalle_ventas || ventaDetalle?.detalleVentas || []

  return (
    <div className="pg-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="pg-modal" style={{ maxWidth: '600px' }}>

        <div className="pg-modal-header">
          <h3>Detalle Venta #{ventaDetalle?.id_venta}</h3>
          <button type="button" className="pg-btn" onClick={onClose} aria-label="Cerrar">
            <X size={16} />
          </button>
        </div>

        <div className="pg-modal-body">
          {detalles.length > 0 ? (
            <table className="pg-table">
              <thead>
                <tr>
                  <th>Producto</th>
                  <th>Cantidad</th>
                  <th>Precio</th>
                  <th>Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {detalles.map((item, index) => (
                  <tr key={index}>
                    <td>{item.producto?.nombre || '-'}</td>
                    <td>{item.cantidad}</td>
                    <td>{formatCOP(item.precio_unitario)}</td>
                    <td>{formatCOP(item.subtotal)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div>Sin detalles</div>
          )}

          <div style={{ marginTop: '20px', textAlign: 'right' }}>
            <strong>
              Total: {formatCOP(ventaDetalle?.total)}
            </strong>
          </div>
        </div>

        <div className="pg-modal-footer">
          <button type="button" className="pg-btn-cancel" onClick={onClose}>
            Cerrar
          </button>
        </div>

      </div>
    </div>
  )
}

export default VentaDetalleModal