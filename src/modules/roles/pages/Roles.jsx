import { Pencil, Trash2, ToggleLeft, ToggleRight, Shield } from 'lucide-react'
import CrudPage from '@/components/ui/CrudPage'
import RolForm from '../components/RolForm'
import useCrudResource from '@/hooks/useCrudResource'
import {
  getRoles,
  createRol,
  updateRol,
  deleteRol,
  toggleRolEstado,
} from '../services/rolesService'

const service = {
  getAll: getRoles,
  create: createRol,
  update: updateRol,
  remove: deleteRol,
  toggle: toggleRolEstado,
}

const SEARCH_KEYS = ['nombre', 'descripcion']

const emptyForm = () => ({ nombre: '', descripcion: '', status: true })

const toForm = (r) => ({
  nombre: r.nombre,
  descripcion: r.descripcion || '',
  status: r.status,
})

const parseValue = (name, value) => (name === 'status' ? value === '1' : value)

const messages = {
  loadError: 'Error al cargar roles',
  createOk: 'Rol creado',
  updateOk: 'Rol actualizado',
  deleteOk: 'Rol eliminado',
  deleteError: 'Error al eliminar',
  toggleOk: 'Estado actualizado',
  toggleError: 'Error al cambiar estado',
  saveError: 'Error',
}

function Roles() {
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
      header: 'Rol',
      render: (r) => (
        <div className="pg-role">
          <div className="pg-icon">
            <Shield size={16} aria-hidden="true" />
          </div>
          {r.nombre}
        </div>
      ),
    },
    { header: 'Descripción', accessor: 'descripcion' },
    {
      header: 'Estado',
      render: (r) => (
        <span className={`pg-badge ${r.status ? 'active' : 'inactive'}`}>
          {r.status ? 'Activo' : 'Inactivo'}
        </span>
      ),
    },
    {
      header: 'Acciones',
      render: (r) => (
        <div className="pg-actions">
          <button
            type="button"
            className="pg-btn edit"
            onClick={() => crud.openEdit(r)}
            aria-label={'Editar ' + r.nombre}
            title="Editar"
          >
            <Pencil size={14} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="pg-btn toggle"
            onClick={() => crud.toggleEstado(r)}
            aria-label={(r.status ? 'Desactivar ' : 'Activar ') + r.nombre}
            title="Cambiar estado"
          >
            {r.status ? <ToggleRight size={14} /> : <ToggleLeft size={14} />}
          </button>
          <button
            type="button"
            className="pg-btn del"
            onClick={() => crud.setDeleteTarget(r)}
            aria-label={'Eliminar ' + r.nombre}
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
      title="Roles"
      subtitle={`${crud.items.length} roles`}
      newLabel="Nuevo rol"
      entityLabel="rol"
      columns={columns}
      rowKey="id_rol"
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
      modalTitle={crud.editando ? 'Editar Rol' : 'Nuevo Rol'}
      FormComponent={RolForm}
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

export default Roles