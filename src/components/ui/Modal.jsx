import { useEffect, useId, useRef } from 'react'
import { X } from 'lucide-react'

function Modal({
  open,
  onClose,
  title,
  children,
  width = '500px',
  role = 'dialog',
  describedBy,
  showClose = true,
  dismissible = true,
}) {
  const titleId = useId()
  const dialogRef = useRef(null)
  const closeRef = useRef(null)
  const onCloseRef = useRef(onClose)
  const dismissibleRef = useRef(dismissible)

  useEffect(() => {
    onCloseRef.current = onClose
    dismissibleRef.current = dismissible
  }, [onClose, dismissible])

  useEffect(() => {
    if (!open) return undefined

    const previouslyFocused = document.activeElement
    const firstFocusable = () =>
      dialogRef.current?.querySelector(
        'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )

    if (closeRef.current) {
      closeRef.current.focus()
    } else {
      const first = firstFocusable()
      if (first) first.focus()
      else dialogRef.current?.focus()
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && dismissibleRef.current) {
        event.stopPropagation()
        onCloseRef.current?.()
        return
      }

      if (event.key !== 'Tab') return

      const focusables = dialogRef.current
        ? [...dialogRef.current.querySelectorAll('button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')]
        : []

      if (!focusables.length) return

      const first = focusables[0]
      const last = focusables[focusables.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
        previouslyFocused.focus()
      }
    }
  }, [open])

  if (!open) return null

  return (
    <div
      className="pg-overlay"
      onClick={(event) => {
        if (
          dismissible &&
          event.target === event.currentTarget
        ) {
          onClose?.()
        }
      }}
    >
      <div
        ref={dialogRef}
        className="pg-modal"
        role={role}
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={describedBy}
        tabIndex={-1}
        style={{ width }}
      >
        <div className="pg-modal-header">
          <h3 id={titleId} className="pg-modal-title">
            {title}
          </h3>

          {showClose && (
            <button
              ref={closeRef}
              type="button"
              className="pg-modal-close"
              onClick={onClose}
              aria-label="Cerrar"
            >
              <X size={20} aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="pg-modal-body">{children}</div>
      </div>
    </div>
  )
}

export default Modal