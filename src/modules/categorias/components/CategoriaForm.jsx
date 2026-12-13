import FormField from '@/components/ui/FormField'

function CategoriaForm({ form, handleChange, handleSubmit, onClose, editando }) {
  return (
    <form onSubmit={handleSubmit}>
      <div className="pg-modal-body">
        <FormField label="Nombre" required>
          <input
            name="nombre"
            placeholder="Nombre…"
            value={form.nombre}
            onChange={handleChange}
            className="pg-input"
            required
          />
        </FormField>

        <FormField label="Descripción">
          <input
            name="descripcion"
            placeholder="Descripción…"
            value={form.descripcion}
            onChange={handleChange}
            className="pg-input"
          />
        </FormField>

        <FormField label="Estado">
          <select
            name="status"
            value={form.status ? '1' : '0'}
            onChange={handleChange}
            className="pg-select"
          >
            <option value="1">Activo</option>
            <option value="0">Inactivo</option>
          </select>
        </FormField>
      </div>

      <div className="pg-modal-footer">
        <button type="button" className="pg-btn-cancel" onClick={onClose}>
          Cancelar
        </button>
        <button type="submit" className="pg-btn-save">
          {editando ? 'Actualizar' : 'Guardar'}
        </button>
      </div>
    </form>
  )
}

export default CategoriaForm