import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { useAuth } from '@/context/AuthContext'
import { Pencil, Trash2, ToggleLeft, ToggleRight, Truck } from 'lucide-react'
import CrudPage from '@/components/ui/CrudPage'
import ProductoForm from '../components/ProductoForm'
import useCrudResource from '@/hooks/useCrudResource'
import { getCategorias } from '@/modules/categorias/services/categoriasService'
import {
  getProductos,
  createProducto,
  updateProducto,
  deleteProducto,
  toggleProductoEstado,
} from '../services/productosService'

const service = {
  getAll: getProductos,
  create: createProducto,
  update: updateProducto,
  remove: deleteProducto,
  toggle: toggleProductoEstado,
}

const SEARCH_KEYS = ['nombre', 'descripcion', 'unidad_medida', 'tipo']

const toForm = (p) => ({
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

const parseValue = (name, value) => {
  if (name === 'status') return value === '1'
  if (name === 'id_categoria') return parseInt(value)
  return value
}

const messages = {
  loadError: 'Error al cargar productos',
  createOk: 'Producto creado',
  updateOk: 'Producto actualizado',
  deleteOk: 'Producto eliminado',
  deleteError: 'Error al eliminar',
  toggleOk: 'Estado actualizado',
  toggleError: 'Error al cambiar estado',
  saveError: 'Error al guardar',
}

function Productos() {
  const { user } = useAuth()
  const rol = user?.rol != null ? Number(user.rol) : null
  // El cajero (2) solo lee: no ve acciones de escritura ni carga categorías.
  const puedeEscribir = rol === 1 || rol === 3

  const [categorias, setCategorias] = useState([])

  useEffect(() => {
    const loadCategorias = async () => {
      try {
        setCategorias(await getCategorias())
      } catch {
        toast.error('Error al cargar categorías')
      }
    }

    if (puedeEscribir) loadCategorias()
  }, [puedeEscribir])

  const emptyForm = () => ({
    nombre: '',
    descripcion: '',
    stock_actual: 0,
    unidad_medida: '',
    precio_compra: '',
    precio_venta: '',
    tipo: 'insumo',
    status: true,
    id_categoria: categorias.length > 0 ? categorias[0].id_categoria : '',
  })

  const crud = useCrudResource({
    service,
    searchKeys: SEARCH_KEYS,
    emptyForm,
    toForm,
    parseValue,
    canWrite: puedeEscribir,
    messages,
  })

  const columns = [
    {
      header: 'Producto',
      render: (p) => (
        <div className="pg-role">
          <div className="pg-icon">
            <Truck size={16} aria-hidden="true" />
          </div>
          {p.nombre}
        </div>
      ),
    },
    { header: 'Descripción', accessor: 'descripcion' },
    { header: 'Stock', accessor: 'stock_actual' },
    { header: 'Tipo', accessor: 'tipo' },
    { header: 'Unidad', accessor: 'unidad_medida' },
    { header: 'Compra', accessor: 'precio_compra' },
    { header: 'Venta', accessor: 'precio_venta' },
    { header: 'Categoría', render: (p) => p.categoria?.nombre || '-' },
    {
      header: 'Estado',
      render: (p) => (
        <span className={`pg-badge ${p.status ? 'active' : 'inactive'}`}>
          {p.status ? 'Activo' : 'Inactivo'}
        </span>
      ),
    },
    ...(puedeEscribir
      ? [
          {
            header: 'Acciones',
            render: (p) => (
              <div className="pg-actions">
                <button
                  type="button"
                  className="pg-btn edit"
                  onClick={() => crud.openEdit(p)}
                  aria-label={'Editar ' + p.nombre}
                  title="Editar"
                >
                  <Pencil size={14} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="pg-btn toggle"
                  onClick={() => crud.toggleEstado(p)}
                  aria-label={(p.status ? 'Desactivar ' : 'Activar ') + p.nombre}
                  title="Cambiar estado"
                >
                  {p.status ? <ToggleRight size={14} /> : <ToggleLeft size={14} />}
                </button>
                <button
                  type="button"
                  className="pg-btn del"
                  onClick={() => crud.setDeleteTarget(p)}
                  aria-label={'Eliminar ' + p.nombre}
                  title="Eliminar"
                >
                  <Trash2 size={14} aria-hidden="true" />
                </button>
              </div>
            ),
          },
        ]
      : []),
  ]

  return (
    <CrudPage
      title="Productos"
      subtitle={`${crud.items.length} productos`}
      newLabel="Nuevo producto"
      entityLabel="producto"
      canWrite={puedeEscribir}
      columns={columns}
      rowKey="id_producto"
      data={crud.paginatedData}
      loading={crud.loading}
      page={crud.page}
      lastPage={crud.lastPage}
      onPageChange={crud.onPageChange}
      search={crud.search}
      onSearchChange={crud.onSearchChange}
      modalOpen={crud.modalOpen}
      onCloseModal={() => crud.setModalOpen(false)}
      onNew={crud.openCreate}
      modalTitle={crud.editando ? 'Editar Producto' : 'Nuevo Producto'}
      FormComponent={ProductoForm}
      formProps={{
        form: crud.form,
        categorias,
        handleChange: crud.handleChange,
        handleSubmit: crud.handleSubmit,
        onClose: () => crud.setModalOpen(false),
        editando: crud.editando,
      }}
      deleteTarget={crud.deleteTarget}
      deleting={crud.deleting}
      onConfirmDelete={crud.confirmarEliminar}
      onCancelDelete={() => crud.setDeleteTarget(null)}
    />
  )
}

export default Productos