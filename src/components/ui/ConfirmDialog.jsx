import { useId } from 'react'
import { AlertTriangle } from 'lucide-react'
import Modal from './Modal'

function ConfirmDialog({
  open,
  title = 'Confirmar acción',
  message,
  confirmLabel = 'Confirmar',
  loadingLabel = 'Procesando…',
  cancelLabel = 'Cancelar',
  loading = false,
  onConfirm,
  onCancel,
}) {
  const descriptionId = useId()

  return (
    <Modal
      open={open}
      onClose={onCancel}
      title={title}
      role="alertdialog"
      describedBy={descriptionId}
      showClose={false}
      dismissible={!loading}
    >
      <div className="confirm-dialog-warning" aria-hidden="true">
        <AlertTriangle size={22} />
      </div>

      <p id={descriptionId} className="confirm-dialog-message">
        {message}
      </p>

      <div className="pg-modal-footer confirm-dialog-footer">
        <button
          type="button"
          className="pg-btn-cancel"
          disabled={loading}
          onClick={onCancel}
        >
          {cancelLabel}
        </button>

        <button
          type="button"
          className="pg-btn-danger"
          disabled={loading}
          onClick={onConfirm}
        >
          {loading ? loadingLabel : confirmLabel}
        </button>
      </div>
    </Modal>
  )
}

export default ConfirmDialog