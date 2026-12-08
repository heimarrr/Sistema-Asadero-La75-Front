import { useEffect, useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import toast from 'react-hot-toast'
import Table from '@/components/ui/Table'
import Modal from '@/components/ui/Modal'
import ProductoForm from '../components/ProductoForm'
import usePagination from '@/hooks/usePagination.jsx'
import '@/styles/global.css'
import '@/styles/components/table.css'
import '@/styles/components/modal.css'
import useSearch from '@/hooks/useSearch' // 👈 NUEVO


import {
  Plus,
  Pencil,
  Trash2,
  ToggleLeft,
  ToggleRight,
  Truck,
} from 'lucide-react'

import {
  getProductos,
  createProducto,
  updateProducto,
  deleteProducto,
  toggleProductoEstado,
} from '../services/productosService'

import {
  getCategorias,
} from '@/modules/categorias/services/categoriasService'

const ProductosSearchKeys = ['nombre', 'descripcion', 'unidad_medida', 'tipo']

function Productos() {

  const { user } = useAuth()
  const rol = user?.rol != null ? Number(user.rol) : null
  // C6: la escritura de productos es de admin (1) y compras (3); el cajero (2) solo lee.
  const puedeEscribir = rol === 1 || rol === 3

  const [productos, setProductos] = useState([])

  const [categorias, setCategorias] = useState([])

  const [modalOpen, setModalOpen] = useState(false)

  const [form, setForm] = useState({
    nombre: '',
    descripcion: '',
    stock_actual: 0,
    unidad_medida: '',
    precio_compra: '',
    precio_venta: '',
    tipo: 'insumo',
    status: true,
    id_categoria: '',
  })

  const [editando, setEditando] = useState(false)
  const [idActual, setIdActual] = useState(null)
  const {
      search,
      setSearch,
      filteredData: productosFiltrados,
    } = useSearch(productos, ProductosSearchKeys)
  

  // 👇 2. USAR EL HOOK sobre el array completo de productos
  const {
    paginatedData: productosPaginados,
    page,
    lastPage,
    onPageChange,
  } = usePagination(productosFiltrados, 10) // 10 productos por página, ajusta si quieres

 const handleSearchChange = (value) => {
    setSearch(value)
    onPageChange(1)
  }

  const LoadProductos = async () => {

    try {

      const data = await getProductos()

      setProductos(data)

    } catch {

      toast.error('Error al cargar productos')
    }
  }

  const LoadCategorias = async () => {

    try {

      const data = await getCategorias()

      setCategorias(data)

    } catch {

      toast.error('Error al cargar categorías')
    }
  }

  useEffect(() => {

    LoadProductos()

  }, [])

  useEffect(() => {

    // C6: el cajero no tiene acceso a /categorias (403), solo se cargan para escritura.
    if (puedeEscribir) {
      LoadCategorias()
    }

  }, [puedeEscribir])


  const handleChange = (e) => {

    const { name, value } = e.target

    let newValue = value

    if (name === 'status') {
      newValue = value === '1'
    }

    if (name === 'id_categoria') {
      newValue = parseInt(value)
    }

    setForm({
      ...form,
      [name]: newValue,
    })
  }


  const openCreate = () => {

    setForm({
      nombre: '',
      descripcion: '',
      stock_actual: 0,
      unidad_medida: '',
      precio_compra: '',
      precio_venta: '',
      tipo: 'insumo',
      status: true,

      id_categoria:
        categorias.length > 0
          ? categorias[0].id_categoria
          : '',
    })

    setEditando(false)

    setIdActual(null)

    setModalOpen(true)
  }

  // =========================
  // MODAL EDIT
  // =========================

  const openEdit = (p) => {

    setForm({
      nombre: p.nombre,
      descripcion: p.descripcion || '',
      stock_actual: p.stock_actual,
      unidad_medida: p.unidad_medida,
      precio_compra: p.precio_compra || '',
      precio_venta: p.precio_venta || '',
      tipo: p.tipo,
      status: p.status,
      id_categoria: p.id_categoria,
    })

    setIdActual(p.id_producto)

    setEditando(true)

    setModalOpen(true)
  }

  // =========================
  // GUARDAR
  // =========================

  const handleSubmit = async (e) => {

    e.preventDefault()

    try {

      if (editando) {

        await updateProducto(idActual, form)

        toast.success('Producto actualizado')

      } else {

        await createProducto(form)
        toast.success('Producto creado')
      }

      setModalOpen(false)

      LoadProductos()

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        'Error al guardar'
      )
    }
  }

  // =========================
  // ELIMINAR
  // =========================

  const handleDelete = async (id) => {

    if (!confirm('¿Eliminar producto?')) return

    try {

      await deleteProducto(id)
      toast.success('Producto eliminado')

      LoadProductos()

    } catch {

      toast.error('Error al eliminar')
    }
  }

  // =========================
  // TOGGLE ESTADO
  // =========================

  const toggleEstado = async (id) => {

    try {

      await toggleProductoEstado(id)
      toast.success('Estado actualizado')
      LoadProductos()
    } catch {

      toast.error('Error al cambiar estado')
    }
  }

  const columns = [

    {
      header: 'Producto',

      render: (p) => (
        <div className="pg-role">
          <div className="pg-icon">
            <Truck size={16} />
          </div>
          {p.nombre}
        </div>
      ),
    },

    {
      header: 'Descripción',
      accessor: 'descripcion',
    },

    {
      header: 'Stock',
      accessor: 'stock_actual',
    },

    {
      header: 'Tipo',
      accessor: 'tipo',
    },

    {
      header: 'Unidad',
      accessor: 'unidad_medida',
    },

    {
      header: 'Compra',
      accessor: 'precio_compra',
    },

    {
      header: 'Venta',
      accessor: 'precio_venta',
    },

    {
      header: 'Categoría',

      render: (p) =>
        p.categoria?.nombre || '-',
    },

    {
      header: 'Estado',

      render: (p) => (

        <span
          className={`pg-badge ${
            p.status
              ? 'active'
              : 'inactive'
          }`}
        >
          {p.status
            ? 'Activo'
            : 'Inactivo'}
        </span>
      ),
    },

    // C6: el cajero no ve acciones de mutación (recibiría 403 del backend).
    ...(puedeEscribir ? [{
      header: 'Acciones',

      render: (p) => (

        <div className="pg-actions">

          <button
          type="button"
            className="pg-btn edit"
            onClick={() => openEdit(p)}
          >
            <Pencil size={14} />
          </button>

          <button
            type="button"
            className="pg-btn toggle"
            onClick={() =>
              toggleEstado(p.id_producto)
            }
          >
            {p.status
              ? <ToggleRight size={14} />
              : <ToggleLeft size={14} />
            }
          </button>

          <button
            type="button"
            className="pg-btn del"
            onClick={() =>
              handleDelete(p.id_producto)
            }
          >
            <Trash2 size={14} />
          </button>

        </div>
      ),
    }] : []),
  ]

  return (

    <div className="pg">

      {/* HEADER */}

      <div className="pg-header">

        <div>

          <h1 className="pg-title">
            Productos
          </h1>

          <p className="pg-sub">
            {productos.length} productos
          </p>

        </div>

        {puedeEscribir && (
          <button
            type="button"
            className="pg-btn-new"
            onClick={openCreate}
          >
            <Plus size={16} />
            Nuevo
          </button>
        )}

      </div>

      {/* TABLA */}

      <Table
        columns={columns}
        data={productosPaginados}   // 👈 3. usar la página actual, no "productos" completo
        rowKey="id_producto"
        page={page}                 // 👈 4. props de paginación
        lastPage={lastPage}
        onPageChange={onPageChange}
        searchable
        searchPlaceholder="Buscar..."
        searchValue={search}
        onSearchChange={handleSearchChange}
      />

      {/* MODAL */}

      <Modal
        open={modalOpen}
        onClose={() =>
          setModalOpen(false)
        }
        title={
          editando
            ? 'Editar Producto'
            : 'Nuevo Producto'
        }
      >

        <ProductoForm
          form={form}
          categorias={categorias}
          handleChange={handleChange}
          handleSubmit={handleSubmit}
          onClose={() =>
            setModalOpen(false)
          }
          editando={editando}
        />

      </Modal>

    </div>
  )
}

export default Productos
