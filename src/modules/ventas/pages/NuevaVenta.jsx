import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { Plus } from 'lucide-react'
import formatCOP from '@/utils/format'
import ProductPicker from '@/components/ui/operation/ProductPicker'
import LineItemsTable from '@/components/ui/operation/LineItemsTable'
import OperationSummary from '@/components/ui/operation/OperationSummary'
import OperationHeader from '@/components/ui/operation/OperationHeader'
import ConfirmarVentaModal from '../components/nueva-venta/ConfirmarVentaModal'
import { getProductos } from '@/modules/productos/services/productosService'
import { createVenta } from '../services/ventasService'

function NuevaVenta() {
  const navigate = useNavigate()

  const [productos, setProductos] = useState([])
  const [loading, setLoading] = useState(false)
  const [items, setItems] = useState([])
  const [detalle, setDetalle] = useState({ id_producto: '', cantidad: 1 })
  const [modalOpen, setModalOpen] = useState(false)

  useEffect(() => {
    loadProductos()
  }, [])

  const loadProductos = async () => {
    try {
      const productos = (await getProductos()) || []

      setProductos(
        productos.filter(
          (producto) =>
            producto.tipo === 'venta' &&
            Number(producto.status) === 1 &&
            Number(producto.precio_venta) > 0,
        ),
      )
    } catch {
      toast.error('Error al cargar productos')
    }
  }

  const productoActual = productos.find(
    (p) => p.id_producto == detalle.id_producto,
  )

  const total = items.reduce((acc, item) => acc + Number(item.subtotal), 0)

  const agregarProducto = () => {
    if (!detalle.id_producto) {
      return toast.error('Selecciona un producto')
    }

    if (!productoActual) {
      return toast.error('Selecciona un producto válido')
    }

    const cantidad = Number(detalle.cantidad)

    if (cantidad < 1) {
      return toast.error('Cantidad inválida')
    }

    if (cantidad > productoActual.stock_actual) {
      return toast.error(`Stock disponible: ${productoActual.stock_actual}`)
    }

    const existente = items.find(
      (p) => p.id_producto == detalle.id_producto,
    )

    if (existente) {
      const nuevaCantidad = existente.cantidad + cantidad

      if (nuevaCantidad > productoActual.stock_actual) {
        return toast.error('Stock insuficiente')
      }

      setItems(
        items.map((p) =>
          p.id_producto == detalle.id_producto
            ? {
                ...p,
                cantidad: nuevaCantidad,
                subtotal: p.precio_unitario * nuevaCantidad,
              }
            : p,
        ),
      )
    } else {
      setItems([
        ...items,
        {
          id_producto: productoActual.id_producto,
          nombre: productoActual.nombre,
          precio_unitario: Number(productoActual.precio_venta),
          cantidad,
          subtotal: Number(productoActual.precio_venta) * cantidad,
          stock_actual: productoActual.stock_actual,
        },
      ])
    }

    setDetalle({ id_producto: '', cantidad: 1 })
  }

  const eliminarProducto = (id) => {
    setItems(items.filter((p) => p.id_producto !== id))
  }

  const cambiarCantidad = (id, valor) => {
    const cantidad = Number(valor)

    if (cantidad < 1) return

    const item = items.find((p) => p.id_producto === id)
    if (!item) return

    if (cantidad > item.stock_actual) {
      return toast.error('Stock insuficiente')
    }

    setItems(
      items.map((p) =>
        p.id_producto === id
          ? { ...p, cantidad, subtotal: p.precio_unitario * cantidad }
          : p,
      ),
    )
  }

  const confirmarVenta = async () => {
    if (items.length === 0) {
      return toast.error('Agrega productos')
    }

    try {
      setLoading(true)

      await createVenta({
        productos: items.map((p) => ({
          id_producto: p.id_producto,
          cantidad: p.cantidad,
        })),
      })

      toast.success('Venta registrada correctamente')
      setItems([])
      setDetalle({ id_producto: '', cantidad: 1 })
      setModalOpen(false)
      await loadProductos()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error al registrar venta')
    } finally {
      setLoading(false)
    }
  }

  const columns = [
    { header: 'Producto', render: (item) => item.nombre },
    {
      header: 'Cantidad',
      render: (item) => (
        <input
          type="number"
          min="1"
          className="op-input"
          value={item.cantidad}
          onChange={(event) => cambiarCantidad(item.id_producto, event.target.value)}
          aria-label={'Cantidad de ' + item.nombre}
        />
      ),
    },
    { header: 'Precio', render: (item) => formatCOP(item.precio_unitario) },
    { header: 'Subtotal', render: (item) => formatCOP(item.subtotal) },
  ]

  return (
    <div className="op">
      <OperationHeader
        title="Nueva venta"
        subtitle="Registra una venta y actualiza automáticamente el inventario."
        onBack={() => navigate('/ventas')}
      />

      <div className="op-grid">
        <div className="op-card">
          <h3 className="op-card-title">Agregar producto</h3>

          <div className="op-form-row--sale">
            <div>
              <ProductPicker
                products={productos}
                value={detalle.id_producto}
                onSelect={(product) =>
                  setDetalle((previous) => ({
                    ...previous,
                    id_producto: product.id_producto,
                  }))
                }
                formatPrice={formatCOP}
              />

              {productoActual && (
                <p className="op-picker-note">
                  Stock disponible: {productoActual.stock_actual}
                </p>
              )}
            </div>

            <div>
              <label className="op-label" htmlFor="op-venta-cantidad">
                Cantidad
              </label>
              <input
                id="op-venta-cantidad"
                type="number"
                min="1"
                className="op-input"
                value={detalle.cantidad}
                onChange={(event) =>
                  setDetalle((previous) => ({
                    ...previous,
                    cantidad: event.target.value,
                  }))
                }
              />
            </div>

            <button
              type="button"
              className="op-btn-primary op-btn-add"
              onClick={agregarProducto}
              aria-label="Agregar producto"
              title="Agregar producto"
            >
              <Plus size={18} aria-hidden="true" />
            </button>
          </div>

          <div style={{ marginTop: '1.5rem' }}>
            <h3 className="op-card-title">Productos agregados</h3>
            <LineItemsTable
              items={items}
              columns={columns}
              onRemove={eliminarProducto}
            />
          </div>
        </div>

        <OperationSummary
          title="Resumen"
          label="Total venta"
          value={total}
          formatMoney={formatCOP}
          submitLabel="Confirmar venta"
          submitType="button"
          disabled={items.length === 0}
          onClick={() => setModalOpen(true)}
          hint="Revisa las cantidades antes de confirmar."
        />
      </div>

      <ConfirmarVentaModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        carrito={items}
        total={total}
        loading={loading}
        onConfirmar={confirmarVenta}
      />
    </div>
  )
}

export default NuevaVenta