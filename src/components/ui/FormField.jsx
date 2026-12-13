import { cloneElement, useId } from 'react'

function FormField({ label, children, hint, error, required = false, className = '' }) {
  const id = useId()

  return (
    <div className={`pg-field ${className}`.trim()}>
      <label className="pg-field-label" htmlFor={id}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>

      {cloneElement(children, {
        id,
        ...(hint || error ? { 'aria-describedby': `${id}-help` } : {}),
      })}

      {(hint || error) && (
        <span
          id={`${id}-help`}
          className={error ? 'pg-field-error' : 'pg-field-hint'}
          role={error ? 'alert' : undefined}
        >
          {error || hint}
        </span>
      )}
    </div>
  )
}

export default FormField