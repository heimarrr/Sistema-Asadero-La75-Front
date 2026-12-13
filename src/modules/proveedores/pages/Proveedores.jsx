import { Pencil, Trash2, ToggleLeft, ToggleRight, Truck } from 'lucide-react'
import CrudPage from '@/components/ui/CrudPage'
import ProveedorForm from '../components/ProveedorForm'
import useCrudResource from '@/hooks/useCrudResource'
import {
  getProveedores,
  createProveedor,
  updateProveedor,
  deleteProveedor,
  toggleProveedorEstado,
} from '../services/proveedorService'

const service = {
  getAll: getProveedores,
  create: createProveedor,
  update: updateProveedor,
  remove: deleteProveedor,
  toggle: toggleProveedorEstado,
}

const SEARCH_KEYS = ['nombre', 'telefono', 'direccion', 'correo']

const emptyForm = () => ({
  nombre: '',
  telefono: '',
  direccion: '',
  correo: '',
  status: true,
})

const toForm = (p) => ({
  nombre: p.nombre,
  telefono: p.telefono || '',
  direccion: p.direccion || '',
  correo: p.correo || '',
  status: p.status,
})

const parseValue = (name, value) => (name === 'status' ? value === '1' : value)

const messages = {
  loadError: 'Error al cargar proveedores',
  createOk: 'Proveedor creado',
  updateOk: 'Proveedor actualizado',
  deleteOk: 'Proveedor eliminado',
  deleteError: 'Error al eliminar',
  toggleOk: 'Estado actualizado',
  toggleError: 'Error al cambiar estado',
  saveError: 'Error',
}

function Proveedores() {
  const crud = useCrudResource({
    service,
    searchKeys: SEARCH_KEYS,
    emptyForm,
    toForm,
    parseValue,
    messages,
  })

  const columns = [
    {
      header: 'Proveedor',
      render: (p) => (
        <div className="pg-role">
          <div className="pg-icon">
            <Truck size={16} aria-hidden="true" />
          </div>
          {p.nombre}
        </div>
      ),
    },
    { header: 'Teléfono', accessor: 'telefono' },
    { header: 'Correo', accessor: 'correo' },
    { header: 'Dirección', accessor: 'direccion' },
    {
      header: 'Estado',
      render: (p) => (
        <span className={`pg-badge ${p.status ? 'active' : 'inactive'}`}>
          {p.status ? 'Activo' : 'Inactivo'}
        </span>
      ),
    },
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

  return (
    <CrudPage
      title="Proveedores"
      subtitle={`${crud.items.length} registrados`}
      newLabel="Nuevo proveedor"
      entityLabel="proveedor"
      columns={columns}
      rowKey="id_proveedor"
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
      modalTitle={crud.editando ? 'Editar Proveedor' : 'Nuevo Proveedor'}
      FormComponent={ProveedorForm}
      formProps={{
        form: crud.form,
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

export default Proveedores