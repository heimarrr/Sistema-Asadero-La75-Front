import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { Plus } from 'lucide-react'
import formatCOP from '@/utils/format'
import ProductPicker from '@/components/ui/operation/ProductPicker'
import LineItemsTable from '@/components/ui/operation/LineItemsTable'
import OperationSummary from '@/components/ui/operation/OperationSummary'
import OperationHeader from '@/components/ui/operation/OperationHeader'
import CompraInfoForm from '../components/nueva-compra/CompraInfoForm'
import { getProveedores } from '@/modules/proveedores/services/proveedorService'
import { getProductos } from '@/modules/productos/services/productosService'
import { createCompra } from '../services/comprasService'

function NuevaCompra() {
  const navigate = useNavigate()

  const [proveedores, setProveedores] = useState([])
  const [productos, setProductos] = useState([])
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    id_proveedor: '',
    fecha: new Date().toISOString().split('T')[0],
    total_compra: 0,
    productos: [],
  })
  const [detalle, setDetalle] = useState({
    id_producto: '',
    cantidad: 1,
    precio_unitario: '',
  })

  useEffect(() => {
    loadProveedores()
    loadProductos()
  }, [])

  const loadProveedores = async () => {
    try {
      setProveedores(await getProveedores())
    } catch {
      toast.error('Error cargando proveedores')
    }
  }

  const loadProductos = async () => {
    try {
      setProductos((await getProductos()) || [])
    } catch {
      toast.error('Error cargando productos')
    }
  }

  const agregarProducto = () => {
    if (!detalle.id_producto || !detalle.cantidad || !detalle.precio_unitario) {
      return toast.error('Completa los datos')
    }

    // Política de esta operación: cada línea es un producto distinto.
    // En venta, en cambio, las cantidades se fusionan (ver NuevaVenta).
    if (form.productos.find((p) => p.id_producto == detalle.id_producto)) {
      return toast.error('El producto ya fue agregado')
    }

    const producto = productos.find(
      (p) => p.id_producto == detalle.id_producto,
    )
    const subtotal = Number(detalle.cantidad) * Number(detalle.precio_unitario)

    const nuevosProductos = [
      ...form.productos,
      {
        id_producto: detalle.id_producto,
        nombre: producto?.nombre || '',
        cantidad: detalle.cantidad,
        precio_unitario: detalle.precio_unitario,
        subtotal,
      },
    ]

    setForm({
      ...form,
      productos: nuevosProductos,
      total_compra: nuevosProductos.reduce(
        (acc, item) => acc + Number(item.subtotal),
        0,
      ),
    })

    setDetalle({ id_producto: '', cantidad: 1, precio_unitario: '' })
  }

  const eliminarProducto = (id) => {
    const nuevosProductos = form.productos.filter(
      (p) => p.id_producto !== id,
    )

    setForm({
      ...form,
      productos: nuevosProductos,
      total_compra: nuevosProductos.reduce(
        (acc, item) => acc + Number(item.subtotal),
        0,
      ),
    })
  }

  const guardarCompra = async (event) => {
    event.preventDefault()

    if (!form.id_proveedor) {
      return toast.error('Selecciona un proveedor')
    }

    if (form.productos.length === 0) {
      return toast.error('Agrega productos')
    }

    try {
      setLoading(true)
      await createCompra(form)
      toast.success('Compra registrada correctamente')
      navigate('/compras')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error al registrar compra')
    } finally {
      setLoading(false)
    }
  }

  const columns = [
    { header: 'Producto', render: (item) => item.nombre },
    { header: 'Cantidad', render: (item) => item.cantidad },
    { header: 'Precio', render: (item) => formatCOP(item.precio_unitario) },
    { header: 'Subtotal', render: (item) => formatCOP(item.subtotal) },
  ]

  return (
    <div className="op">
      <OperationHeader
        title="Nueva compra"
        subtitle="Registrar ingreso de productos"
        onBack={() => navigate('/compras')}
      />

      <form onSubmit={guardarCompra}>
        <div className="op-grid">
          <div>
            <CompraInfoForm
              form={form}
              setForm={setForm}
              proveedores={proveedores}
            />

            <div className="op-card" style={{ marginTop: '20px' }}>
              <h3 className="op-card-title">Agregar productos</h3>

              <div className="op-form-row">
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

                <div>
                  <label className="op-label" htmlFor="op-compra-cantidad">
                    Cantidad
                  </label>
                  <input
                    id="op-compra-cantidad"
                    type="number"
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

                <div>
                  <label className="op-label" htmlFor="op-compra-precio">
                    Precio
                  </label>
                  <input
                    id="op-compra-precio"
                    type="number"
                    className="op-input"
                    value={detalle.precio_unitario}
                    onChange={(event) =>
                      setDetalle((previous) => ({
                        ...previous,
                        precio_unitario: event.target.value,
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
                  items={form.productos}
                  columns={columns}
                  onRemove={eliminarProducto}
                />
              </div>
            </div>
          </div>

          <OperationSummary
            title="Resumen"
            label="Total compra"
            value={form.total_compra}
            formatMoney={formatCOP}
            submitLabel="Guardar compra"
            submitType="submit"
            loading={loading}
          />
        </div>
      </form>
    </div>
  )
}

export default NuevaCompra