import { Plus } from 'lucide-react'
import Table from './Table'
import Modal from './Modal'
import ConfirmDialog from './ConfirmDialog'

function CrudPage({
  title,
  subtitle,
  canWrite = true,
  newLabel = 'Nuevo',
  columns,
  rowKey,
  searchPlaceholder = 'Buscar…',
  data,
  loading,
  page,
  lastPage,
  onPageChange,
  search,
  onSearchChange,
  modalOpen,
  onCloseModal,
  onNew,
  modalTitle,
  FormComponent,
  formProps,
  deleteTarget,
  entityLabel,
  nameField = 'nombre',
  deleting,
  onConfirmDelete,
  onCancelDelete,
}) {
  return (
    <div className="pg">
      <div className="pg-header">
        <div>
          <h1 className="pg-title">{title}</h1>
          <p className="pg-sub">{subtitle}</p>
        </div>

        {canWrite && (
          <button type="button" className="pg-btn-new" onClick={onNew}>
            <Plus size={16} />
            {newLabel}
          </button>
        )}
      </div>

      <Table
        columns={columns}
        data={data}
        loading={loading}
        rowKey={rowKey}
        page={page}
        lastPage={lastPage}
        onPageChange={onPageChange}
        searchable
        searchPlaceholder={searchPlaceholder}
        searchValue={search}
        onSearchChange={onSearchChange}
      />

      {canWrite && (
        <Modal open={modalOpen} onClose={onCloseModal} title={modalTitle}>
          <FormComponent {...formProps} />
        </Modal>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title={`Eliminar ${entityLabel}`}
        message={
          deleteTarget
            ? `¿Eliminar «${deleteTarget[nameField]}»? Esta acción no se puede deshacer.`
            : ''
        }
        confirmLabel={`Eliminar ${entityLabel}`}
        loadingLabel="Eliminando…"
        loading={deleting}
        onCancel={onCancelDelete}
        onConfirm={onConfirmDelete}
      />
    </div>
  )
}

export default CrudPage