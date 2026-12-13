import { useCallback, useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import usePagination from './usePagination.jsx'
import useSearch from './useSearch.jsx'

const identity = (response) => response

// Lógica compartida por las páginas de catálogo (CRUD).
// No contiene reglas de negocio: solo estado, búsqueda, paginación y llamadas al servicio.
function useCrudResource({
  service,
  unwrap = identity,
  searchKeys = [],
  idField = 'id',
  emptyForm,
  toForm,
  parseValue,
  pageSize = 10,
  messages = {},
}) {
  const [items, setItems] = useState([])
  const [form, setForm] = useState(() => emptyForm())
  const [editando, setEditando] = useState(false)
  const [idActual, setIdActual] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleting, setDeleting] = useState(false)
  const [loading, setLoading] = useState(false)

  const { search, setSearch, filteredData } = useSearch(items, searchKeys)
  const {
    paginatedData,
    page,
    lastPage,
    onPageChange,
  } = usePagination(filteredData, pageSize)

  const load = useCallback(async () => {
    setLoading(true)

    try {
      const response = await service.getAll()
      setItems(unwrap(response) || [])
    } catch {
      toast.error(messages.loadError || 'Error al cargar los registros')
    } finally {
      setLoading(false)
    }
  }, [service, unwrap, messages.loadError])

  useEffect(() => {
    load()
  }, [load])

  const onSearchChange = (value) => {
    setSearch(value)
    onPageChange(1)
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    const nextValue = parseValue ? parseValue(name, value) : value
    setForm((previous) => ({ ...previous, [name]: nextValue }))
  }

  const openCreate = () => {
    setForm(emptyForm())
    setEditando(false)
    setIdActual(null)
    setModalOpen(true)
  }

  const openEdit = (row) => {
    setForm(toForm(row))
    setIdActual(row[idField])
    setEditando(true)
    setModalOpen(true)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    try {
      if (editando) {
        await service.update(idActual, form)
        toast.success(messages.updateOk || 'Registro actualizado')
      } else {
        await service.create(form)
        toast.success(messages.createOk || 'Registro creado')
      }

      setModalOpen(false)
      await load()
    } catch (error) {
      const data = error.response?.data
      const validationMessage = data?.errors
        ? Object.values(data.errors).flat()[0]
        : null

      toast.error(
        validationMessage || data?.message || messages.saveError || 'Error al guardar',
      )
    }
  }

  const confirmarEliminar = async () => {
    if (!deleteTarget) return

    setDeleting(true)

    try {
      await service.remove(deleteTarget[idField])
      toast.success(messages.deleteOk || 'Registro eliminado')
      setDeleteTarget(null)
      await load()
    } catch {
      toast.error(messages.deleteError || 'Error al eliminar')
    } finally {
      setDeleting(false)
    }
  }

  const toggleEstado = async (row) => {
    try {
      await service.toggle(row[idField])
      toast.success(messages.toggleOk || 'Estado actualizado')
      await load()
    } catch {
      toast.error(messages.toggleError || 'Error al cambiar estado')
    }
  }

  return {
    items,
    form,
    editando,
    idActual,
    modalOpen,
    setModalOpen,
    deleteTarget,
    setDeleteTarget,
    deleting,
    loading,
    search,
    onSearchChange,
    filteredData,
    paginatedData,
    page,
    lastPage,
    onPageChange,
    load,
    handleChange,
    openCreate,
    openEdit,
    handleSubmit,
    confirmarEliminar,
    toggleEstado,
  }
}

export default useCrudResource