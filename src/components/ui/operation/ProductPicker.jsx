import { useEffect, useId, useRef, useState } from 'react'
import { Search } from 'lucide-react'

// Selector de producto con soporte completo de teclado (combobox/listbox).
function ProductPicker({
  products = [],
  value,
  onSelect,
  label = 'Producto',
  placeholder = 'Buscar producto…',
  formatPrice,
  emptyMessage = 'No se encontraron productos',
}) {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const listId = useId()
  const inputId = useId()
  const rootRef = useRef(null)

  const selected = products.find((p) => String(p.id_producto) === String(value))
  const filtered = products.filter((p) =>
    p.nombre.toLowerCase().includes(query.trim().toLowerCase()),
  )

  useEffect(() => {
    setQuery(value ? selected?.nombre || '' : '')
  }, [value, selected?.nombre])

  useEffect(() => {
    if (!open) return undefined

    const handleOutside = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) {
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', handleOutside)
    return () => document.removeEventListener('mousedown', handleOutside)
  }, [open])

  const choose = (product) => {
    onSelect(product)
    setQuery(product.nombre)
    setOpen(false)
    setActive(0)
  }

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setOpen(true)
      setActive((i) => Math.min(i + 1, filtered.length - 1))
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setOpen(true)
      setActive((i) => Math.max(i - 1, 0))
    } else if (event.key === 'Home') {
      event.preventDefault()
      setActive(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      setActive(Math.max(filtered.length - 1, 0))
    } else if (event.key === 'Enter' && open && filtered[active]) {
      event.preventDefault()
      choose(filtered[active])
    } else if (event.key === 'Escape') {
      setOpen(false)
    }
  }

  const showList = open && query.trim().length > 0

  return (
    <div className="op-picker" ref={rootRef}>
      <label className="op-label" htmlFor={inputId}>
        {label}
      </label>

      <div className="op-picker-input-wrap">
        <Search size={16} className="op-picker-icon" aria-hidden="true" />
        <input
          id={inputId}
          className="op-input op-picker-input"
          type="text"
          role="combobox"
          autoComplete="off"
          aria-expanded={showList}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={
            showList && filtered[active] ? `${listId}-${active}` : undefined
          }
          placeholder={placeholder}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value)
            setOpen(true)
            setActive(0)
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
        />
      </div>

      {showList && (
        <ul id={listId} role="listbox" className="op-picker-list">
          {filtered.length > 0 ? (
            filtered.map((product, index) => (
              <li
                key={product.id_producto}
                id={`${listId}-${index}`}
                role="option"
                aria-selected={index === active}
                className={`op-picker-option ${index === active ? 'active' : ''}`}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => choose(product)}
              >
                <span>{product.nombre}</span>
                {formatPrice && <span>{formatPrice(product.precio_venta)}</span>}
              </li>
            ))
          ) : (
            <li className="op-picker-empty">{emptyMessage}</li>
          )}
        </ul>
      )}
    </div>
  )
}

export default ProductPicker