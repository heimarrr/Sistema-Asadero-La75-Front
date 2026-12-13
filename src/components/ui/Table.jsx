import { ChevronLeft, ChevronRight, Search, X, Loader2 } from 'lucide-react'

function Table({
  columns,
  data,
  loading = false,
  rowKey = 'id',
  emptyMessage = 'No hay registros',
  ariaLabel = 'Resultados',
  page = 1,
  lastPage = 1,
  onPageChange = () => {},
  searchable = false,
  searchPlaceholder = 'Buscar…',
  searchValue = '',
  onSearchChange = () => {},
}) {

  const getPages = () => {
    if (lastPage <= 7) {
      return Array.from({ length: lastPage }, (_, i) => i + 1)
    }
    const pages = []
    if (page <= 4) {
      pages.push(1, 2, 3, 4, 5, '...', lastPage)
    } else if (page >= lastPage - 3) {
      pages.push(1, '...', lastPage - 4, lastPage - 3, lastPage - 2, lastPage - 1, lastPage)
    } else {
      pages.push(1, '...', page - 1, page, page + 1, '...', lastPage)
    }
    return pages
  }

  return (
    <div className="pg-card table-wrapper">

      {/* BUSCADOR */}
      {searchable && (
        <div className="table-search">
          <Search size={16} className="table-search-icon" />
          <input
            type="text"
            className="table-search-input"
            aria-label={searchPlaceholder}
            placeholder={searchPlaceholder}
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          {searchValue && (
            <button
              type="button"
              className="table-search-clear"
              onClick={() => onSearchChange('')}
              aria-label="Limpiar búsqueda"
            >
              <X size={14} />
            </button>
          )}
        </div>
      )}

      {loading ? (
        <div className="pg-loading" role="status" aria-live="polite">
          <Loader2 className="pg-loading-spin" size={18} aria-hidden="true" />
          Cargando…
        </div>
      ) : (
        <>
          {/* TABLA */}
          <p className="table-scroll-hint">
            Desliza horizontalmente para ver todas las columnas →
          </p>

          <div
            className="pg-table-container"
            role="region"
            aria-label="Tabla de registros"
            tabIndex={0}
          >
            <table className="pg-table" aria-label={ariaLabel}>

              <thead>
                <tr>
                  {columns.map((col) => (
                    <th key={col.accessor || col.id || col.header} scope="col">
                      {col.header}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {data.length > 0 ? (
                  data.map((row, rowIndex) => {
                    const currentKey = row[rowKey] !== undefined ? row[rowKey] : rowIndex
                    return (
                      <tr key={currentKey}>
                        {columns.map((col) => (
                          <td key={col.accessor || col.id || col.header}>
                            {col.render ? col.render(row) : row[col.accessor] || '-'}
                          </td>
                        ))}
                      </tr>
                    )
                  })
                ) : (
                  <tr>
                    <td colSpan={columns.length} className="table-empty" role="status">
                      {emptyMessage}
                    </td>
                  </tr>
                )}
              </tbody>

            </table>
          </div>

          {/* PAGINACIÓN */}
          {lastPage > 1 && (
            <div className="table-pagination">

              <button
                type="button"
                className="pagination-btn pagination-arrow"
                disabled={page === 1}
                onClick={() => onPageChange(page - 1)}
                aria-label="Página anterior"
              >
                <ChevronLeft size={16} />
              </button>

              {getPages().map((p, i) =>
                p === '...' ? (
                  <span key={`dots-${i}`} className="pagination-dots">···</span>
                ) : (
                  <button
                    type="button"
                    key={p}
                    className={`pagination-btn ${page === p ? 'active' : ''}`}
                    onClick={() => onPageChange(p)}
                    aria-label={`Página ${p}`}
                    aria-current={page === p ? 'page' : undefined}
                  >
                    {p}
                  </button>
                )
              )}

              <button
                type="button"
                className="pagination-btn pagination-arrow"
                disabled={page === lastPage}
                onClick={() => onPageChange(page + 1)}
                aria-label="Página siguiente"
              >
                <ChevronRight size={16} />
              </button>

            </div>
          )}
        </>
      )}

    </div>
  )
}

export default Table