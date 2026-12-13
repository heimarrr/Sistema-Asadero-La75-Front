import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { Pencil, Trash2, ToggleLeft, ToggleRight, Users } from 'lucide-react'
import CrudPage from '@/components/ui/CrudPage'
import UsuarioForm from '../components/UsuarioForm'
import useCrudResource from '@/hooks/useCrudResource'
import { getRoles } from '@/modules/roles/services/rolesService'
import {
  getUsuarios,
  createUsuario,
  updateUsuario,
  deleteUsuario,
  toggleUsuarioEstado,
} from '../services/usuariosService'

const service = {
  getAll: getUsuarios,
  create: createUsuario,
  update: updateUsuario,
  remove: deleteUsuario,
  toggle: toggleUsuarioEstado,
}

// getUsuarios devuelve la respuesta completa: los registros viven en `data`.
const unwrap = (response) => response.data

const SEARCH_KEYS = ['nombre', 'usuario', 'correo']

const toForm = (u) => ({
  nombre: u.nombre,
  usuario: u.usuario,
  correo: u.correo,
  contrasena: '',
  id_rol: u.id_rol,
  estado: u.estado,
})

const parseValue = (name, value) => {
  if (name === 'estado') return value === '1'
  if (name === 'id_rol') return parseInt(value)
  return value
}

const messages = {
  loadError: 'Error al cargar usuarios',
  createOk: 'Usuario creado',
  updateOk: 'Usuario actualizado',
  deleteOk: 'Usuario eliminado',
  deleteError: 'Error al eliminar',
  toggleOk: 'Estado actualizado',
  toggleError: 'Error al cambiar estado',
  saveError: 'Error en operación',
}

function Usuarios() {
  const [roles, setRoles] = useState([])

  useEffect(() => {
    const loadRoles = async () => {
      try {
        setRoles(await getRoles())
      } catch {
        toast.error('Error al cargar roles')
      }
    }

    loadRoles()
  }, [])

  const emptyForm = () => ({
    nombre: '',
    usuario: '',
    correo: '',
    contrasena: '',
    id_rol: roles?.[0]?.id_rol || '',
    estado: true,
  })

  const crud = useCrudResource({
    service,
    unwrap,
    searchKeys: SEARCH_KEYS,
    emptyForm,
    toForm,
    parseValue,
    messages,
  })

  const columns = [
    {
      header: 'Nombre',
      render: (u) => (
        <div className="pg-role">
          <div className="pg-icon">
            <Users size={16} aria-hidden="true" />
          </div>
          {u.nombre}
        </div>
      ),
    },
    { header: 'Usuario', accessor: 'usuario' },
    { header: 'Correo', accessor: 'correo' },
    { header: 'Rol', render: (u) => u.rol?.nombre || '-' },
    {
      header: 'Estado',
      render: (u) => (
        <span className={`pg-badge ${u.estado ? 'active' : 'inactive'}`}>
          {u.estado ? 'Activo' : 'Inactivo'}
        </span>
      ),
    },
    {
      header: 'Acciones',
      render: (u) => (
        <div className="pg-actions">
          <button
            type="button"
            className="pg-btn edit"
            onClick={() => crud.openEdit(u)}
            aria-label={'Editar ' + u.nombre}
            title="Editar"
          >
            <Pencil size={14} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="pg-btn toggle"
            onClick={() => crud.toggleEstado(u)}
            aria-label={(u.estado ? 'Desactivar ' : 'Activar ') + u.nombre}
            title="Cambiar estado"
          >
            {u.estado ? <ToggleRight size={14} /> : <ToggleLeft size={14} />}
          </button>
          <button
            type="button"
            className="pg-btn del"
            onClick={() => crud.setDeleteTarget(u)}
            aria-label={'Eliminar ' + u.nombre}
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
      title="Usuarios"
      subtitle={`${crud.items.length} usuarios`}
      newLabel="Nuevo usuario"
      entityLabel="usuario"
      columns={columns}
      rowKey="id_usuario"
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
      modalTitle={crud.editando ? 'Editar Usuario' : 'Nuevo Usuario'}
      FormComponent={UsuarioForm}
      formProps={{
        form: crud.form,
        roles,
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

export default Usuarios