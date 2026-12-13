import { Trash2 } from 'lucide-react'

// Tabla de líneas compartida por ventas y compras.
function LineItemsTable({
  items = [],
  columns = [],
  onRemove,
  emptyMessage = 'No hay productos agregados',
}) {
  return (
    <div className="op-table-wrap">
      <table className="op-table">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.header} scope="col">
                {column.header}
              </th>
            ))}
            <th scope="col">
              <span className="sr-only">Acciones</span>
            </th>
          </tr>
        </thead>

        <tbody>
          {items.length === 0 ? (
            <tr>
              <td colSpan={columns.length + 1} className="op-table-empty" role="status">
                {emptyMessage}
              </td>
            </tr>
          ) : (
            items.map((item) => (
              <tr key={item.id_producto}>
                {columns.map((column) => (
                  <td key={column.header}>{column.render(item)}</td>
                ))}
                <td>
                  <button
                    type="button"
                    className="op-btn-danger-ghost"
                    onClick={() => onRemove(item.id_producto)}
                    aria-label={'Quitar ' + item.nombre}
                    title="Quitar"
                  >
                    <Trash2 size={16} aria-hidden="true" />
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default LineItemsTable