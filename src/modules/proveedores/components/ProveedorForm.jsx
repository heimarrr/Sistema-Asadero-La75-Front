import FormField from '@/components/ui/FormField'

function ProveedorForm({ form, handleChange, handleSubmit, onClose, editando }) {
  return (
    <form onSubmit={handleSubmit}>
      <div className="pg-modal-body">
        <FormField label="Nombre del proveedor" required>
          <input
            name="nombre"
            placeholder="Nombre…"
            value={form.nombre}
            onChange={handleChange}
            className="pg-input"
            required
          />
        </FormField>

        <FormField label="Teléfono">
          <input
            name="telefono"
            type="tel"
            autoComplete="tel"
            placeholder="300 000 0000"
            value={form.telefono}
            onChange={handleChange}
            className="pg-input"
          />
        </FormField>

        <FormField label="Correo electrónico">
          <input
            name="correo"
            type="email"
            autoComplete="email"
            spellCheck={false}
            placeholder="proveedor@ejemplo.com"
            value={form.correo}
            onChange={handleChange}
            className="pg-input"
          />
        </FormField>

        <FormField label="Dirección">
          <input
            name="direccion"
            autoComplete="street-address"
            placeholder="Calle 1 # 2-34"
            value={form.direccion}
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

export default ProveedorForm