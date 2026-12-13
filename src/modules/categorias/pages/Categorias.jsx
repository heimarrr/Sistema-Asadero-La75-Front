import { Pencil, Trash2, ToggleLeft, ToggleRight, Tag } from 'lucide-react'
import CrudPage from '@/components/ui/CrudPage'
import CategoriaForm from '../components/CategoriaForm'
import useCrudResource from '@/hooks/useCrudResource'
import {
  getCategorias,
  createCategoria,
  updateCategoria,
  deleteCategoria,
  toggleCategoriaEstado,
} from '../services/categoriasService'

const service = {
  getAll: getCategorias,
  create: createCategoria,
  update: updateCategoria,
  remove: deleteCategoria,
  toggle: toggleCategoriaEstado,
}

const SEARCH_KEYS = ['nombre', 'descripcion']

const emptyForm = () => ({ nombre: '', descripcion: '', status: true })

const toForm = (c) => ({
  nombre: c.nombre,
  descripcion: c.descripcion || '',
  status: c.status,
})

const parseValue = (name, value) => (name === 'status' ? value === '1' : value)

const messages = {
  loadError: 'Error al cargar categorías',
  createOk: 'Categoría creada',
  updateOk: 'Categoría actualizada',
  deleteOk: 'Categoría eliminada',
  deleteError: 'No se puede eliminar',
  toggleOk: 'Estado actualizado',
  toggleError: 'Error al cambiar estado',
  saveError: 'Error',
}

function Categorias() {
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
      header: 'Categoría',
      render: (c) => (
        <div className="pg-role">
          <div className="pg-icon">
            <Tag size={16} aria-hidden="true" />
          </div>
          {c.nombre}
        </div>
      ),
    },
    { header: 'Descripción', accessor: 'descripcion' },
    {
      header: 'Estado',
      render: (c) => (
        <span className={`pg-badge ${c.status ? 'active' : 'inactive'}`}>
          {c.status ? 'Activo' : 'Inactivo'}
        </span>
      ),
    },
    {
      header: 'Acciones',
      render: (c) => (
        <div className="pg-actions">
          <button
            type="button"
            className="pg-btn edit"
            onClick={() => crud.openEdit(c)}
            aria-label={'Editar ' + c.nombre}
            title="Editar"
          >
            <Pencil size={14} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="pg-btn toggle"
            onClick={() => crud.toggleEstado(c)}
            aria-label={(c.status ? 'Desactivar ' : 'Activar ') + c.nombre}
            title="Cambiar estado"
          >
            {c.status ? <ToggleRight size={14} /> : <ToggleLeft size={14} />}
          </button>
          <button
            type="button"
            className="pg-btn del"
            onClick={() => crud.setDeleteTarget(c)}
            aria-label={'Eliminar ' + c.nombre}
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
      title="Categorías"
      subtitle={`${crud.items.length} categorías`}
      newLabel="Nueva categoría"
      entityLabel="categoría"
      columns={columns}
      rowKey="id_categoria"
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
      modalTitle={crud.editando ? 'Editar Categoría' : 'Nueva Categoría'}
      FormComponent={CategoriaForm}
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

export default Categorias