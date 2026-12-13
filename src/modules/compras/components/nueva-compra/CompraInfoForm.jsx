import FormField from '@/components/ui/FormField'

function CompraInfoForm({ form, setForm, proveedores }) {
  return (
    <div className="op-card">
      <h3 className="op-card-title">Información general</h3>

      <div className="op-form-stack">
        <FormField label="Proveedor">
          <select
            className="op-input"
            value={form.id_proveedor}
            onChange={(event) =>
              setForm({ ...form, id_proveedor: event.target.value })
            }
          >
            <option value="">Seleccionar</option>
            {proveedores.map((proveedor) => (
              <option
                key={proveedor.id_proveedor}
                value={proveedor.id_proveedor}
              >
                {proveedor.nombre}
              </option>
            ))}
          </select>
        </FormField>

        <FormField label="Fecha">
          <input
            type="date"
            className="op-input"
            value={form.fecha}
            onChange={(event) =>
              setForm({ ...form, fecha: event.target.value })
            }
          />
        </FormField>
      </div>
    </div>
  )
}

export default CompraInfoForm