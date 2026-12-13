import FormField from '@/components/ui/FormField'

function UsuarioForm({ form, roles, handleChange, handleSubmit, onClose, editando }) {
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

        <FormField label="Usuario">
          <input
            name="usuario"
            autoComplete="username"
            spellCheck={false}
            placeholder="Nombre de usuario"
            value={form.usuario}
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
            placeholder="correo@ejemplo.com"
            value={form.correo}
            onChange={handleChange}
            className="pg-input"
          />
        </FormField>

        <FormField
          label="Contraseña"
          required={!editando}
          hint={editando ? 'Déjalo vacío para conservar la contraseña actual.' : undefined}
        >
          <input
            name="contrasena"
            type="password"
            autoComplete="new-password"
            placeholder="••••••••"
            value={form.contrasena}
            onChange={handleChange}
            className="pg-input"
            minLength={8}
            required={!editando}
          />
        </FormField>

        <FormField label="Rol">
          <select
            name="id_rol"
            value={form.id_rol}
            onChange={handleChange}
            className="pg-select"
          >
            {roles.map((rol) => (
              <option key={rol.id_rol} value={rol.id_rol}>
                {rol.nombre}
              </option>
            ))}
          </select>
        </FormField>

        <FormField label="Estado">
          <select
            name="estado"
            value={form.estado ? '1' : '0'}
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

export default UsuarioForm