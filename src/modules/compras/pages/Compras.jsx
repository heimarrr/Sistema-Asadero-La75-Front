import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { Eye, Trash2, ShoppingCart } from 'lucide-react'
import { Link } from 'react-router-dom'
import Table from '@/components/ui/Table'
import CompraDetalleModal from '../components/CompraDetalleModal'
import CompraDeleteModal from '../components/CompraDeleteModal'
import { getCompras, getCompra, deleteCompra } from '../services/comprasService'
import usePagination from '@/hooks/usePagination'
import useSearch from '@/hooks/useSearch'
import formatCOP from '@/utils/format'

const COMPRAS_SEARCH_KEYS = [
  'id_compra', 
  'fecha', 
  'proveedor.nombre',
  'usuario.nombre',]

function Compras() {
  const [compras, setCompras] = useState([])
  const [compraDetalle, setCompraDetalle] = useState(null)
  const [compraEliminar, setCompraEliminar] = useState(null)
  const [modalDetalle, setModalDetalle] = useState(false)
  const [modalEliminar, setModalEliminar] = useState(false)
  
  const {
    search,
    setSearch,
    filteredData: comprasFiltrados,
  } = useSearch(compras, COMPRAS_SEARCH_KEYS)

  const {
    paginatedData: comprasPaginadas,
    page,
    lastPage,
    onPageChange,
  } = usePagination(comprasFiltrados, 10)

  const handleSearchChange = (value) => {
    setSearch(value)
    onPageChange(1)
  }

  const loadCompras = async () => {
    try {
      const data = await getCompras()
      setCompras(data || [])
    } catch {
      toast.error('Error al cargar compras')
    }
  }

  useEffect(() => {
    loadCompras()
  }, [])

  const verDetalle = async (id) => {
    try {
      const data = await getCompra(id)

      setCompraDetalle(data)

      setModalDetalle(true)
    } catch {
      toast.error('Error al obtener detalle')
    }
  }

  const openEliminar = (compra) => {
    setCompraEliminar(compra)
    setModalEliminar(true)
  }

  const confirmarEliminar = async () => {
    try {
      await deleteCompra(compraEliminar.id_compra)

      toast.success('Compra anulada')

      setModalEliminar(false)

      loadCompras()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error al anular compra')
    }
  }

  const columns = [
    {
      header: 'Compra',

      render: (c) => (
        <div className="pg-role">
          <div className="pg-icon">
            <ShoppingCart size={16} />
          </div>
          #{c.id_compra}
        </div>
      ),
    },

    {
      header: 'Fecha',

      render: (c) => new Date(c.fecha).toLocaleDateString(),
    },

    {
      header: 'Proveedor',

      render: (c) => c.proveedor?.nombre || '-',
    },

    {
      header: 'Usuario',

      render: (c) => c.usuario?.nombre || '-',
    },

    {
      header: 'Total',

      render: (c) => formatCOP(c.total),
    },

    {
      header: 'Estado',

      render: (c) => (
        <span className={`pg-badge ${c.status == 1 ? 'active' : 'inactive'}`}>
          {c.status == 1 ? 'Activa' : 'Anulada'}
        </span>
      ),
    },

    {
      header: 'Acciones',

      render: (c) => (
        <div className="pg-actions">
          <button
            type="button"
            className="pg-btn"
            onClick={() => verDetalle(c.id_compra)}
            aria-label={"Ver detalle de la compra #" + c.id_compra}
            title="Ver detalle"
          >
            <Eye size={14} />
          </button>

          {c.status == 1 && (
            <button
            type="button"
            className="pg-btn del"
            onClick={() => openEliminar(c)}
            aria-label={"Anular compra #" + c.id_compra}
            title="Anular"
          >
              <Trash2 size={14} />
            </button>
          )}
        </div>
      ),
    },
  ]

  return (
    <div className="pg">
      <div className="pg-header">
        <div>
          <h1 className="pg-title">Compras</h1>

          <p className="pg-sub">{compras.length} registradas</p>
        </div>

        <Link to="/compras/nueva" className="pg-btn-new">
          <ShoppingCart size={16} />
          Nueva Compra
        </Link>
      </div>

      <Table
        columns={columns}
        data={comprasPaginadas}
        rowKey="id_compra"
        page={page} // 👈 4. props de paginación
        lastPage={lastPage}
        onPageChange={onPageChange}
        searchable
        searchPlaceholder="Buscar…"
        searchValue={search}
        onSearchChange={handleSearchChange}
      />

      <CompraDetalleModal
        open={modalDetalle}
        onClose={() => setModalDetalle(false)}
        compraDetalle={compraDetalle}
      />

      <CompraDeleteModal
        open={modalEliminar}
        onClose={() => setModalEliminar(false)}
        compraEliminar={compraEliminar}
        confirmarEliminar={confirmarEliminar}
      />
    </div>
  )
}

export default Compras
