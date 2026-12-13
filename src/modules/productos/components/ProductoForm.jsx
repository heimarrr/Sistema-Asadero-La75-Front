import FormField from '@/components/ui/FormField'

function ProductoForm({
  form,
  categorias = [],
  handleChange,
  handleSubmit,
  onClose,
  editando,
}) {
  return (
    <form onSubmit={handleSubmit}>
      <div className="pg-modal-body">
        <FormField label="Nombre del producto" required>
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

        <FormField label="Stock actual">
          <input
            name="stock_actual"
            placeholder="0"
            value={form.stock_actual}
            onChange={handleChange}
            className="pg-input"
          />
        </FormField>

        <FormField label="Tipo">
          <input
            name="tipo"
            placeholder="Insumo o producto"
            value={form.tipo}
            onChange={handleChange}
            className="pg-input"
          />
        </FormField>

        <FormField label="Unidad de medida">
          <input
            name="unidad_medida"
            placeholder="Und, Kg, Bultos…"
            value={form.unidad_medida}
            onChange={handleChange}
            className="pg-input"
          />
        </FormField>

        <FormField label="Precio de compra">
          <input
            name="precio_compra"
            placeholder="0"
            value={form.precio_compra}
            onChange={handleChange}
            className="pg-input"
          />
        </FormField>

        <FormField label="Precio de venta">
          <input
            name="precio_venta"
            placeholder="0"
            value={form.precio_venta}
            onChange={handleChange}
            className="pg-input"
          />
        </FormField>

        <FormField label="Categoría" required>
          <select
            name="id_categoria"
            value={form.id_categoria}
            onChange={handleChange}
            className="pg-select"
            required
          >
            <option value="">Selecciona una categoría</option>
            {categorias?.map((categoria) => (
              <option key={categoria.id_categoria} value={categoria.id_categoria}>
                {categoria.nombre}
              </option>
            ))}
          </select>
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
          {editando ? 'Actualizar producto' : 'Guardar producto'}
        </button>
      </div>
    </form>
  )
}

export default ProductoForm