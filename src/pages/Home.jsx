import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/api'
import formatCOP from '@/utils/format'
import {
  Users,
  ShoppingCart,
  Package,
  TrendingUp,
  DollarSign,
  AlertTriangle,
  Clock,
} from 'lucide-react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const STOCK_THRESHOLD = 5

const dateFormatter = new Intl.DateTimeFormat('es-CO', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
})

const dayFormatter = new Intl.DateTimeFormat('es-CO', {
  day: '2-digit',
  month: 'short',
})

const localKey = (date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`

function Home() {
  const [data, setData] = useState({ usuarios: [], ventas: [], productos: [] })
  const [errors, setErrors] = useState({
    usuarios: false,
    ventas: false,
    productos: false,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    const getData = async () => {
      const [resUsr, resVnt, resProd] = await Promise.allSettled([
        api.get('/usuarios'),
        api.get('/ventas'),
        api.get('/productos'),
      ])

      if (cancelled) return

      const nextErrors = {
        usuarios: resUsr.status !== 'fulfilled',
        ventas: resVnt.status !== 'fulfilled',
        productos: resProd.status !== 'fulfilled',
      }

      setErrors(nextErrors)
      setData({
        usuarios: nextErrors.usuarios ? [] : resUsr.value.data?.data || [],
        ventas: nextErrors.ventas ? [] : resVnt.value.data?.data || [],
        productos: nextErrors.productos ? [] : resProd.value.data?.data || [],
      })
      setLoading(false)
    }

    getData()

    return () => {
      cancelled = true
    }
  }, [])

  const ventasActivas = useMemo(
    () => data.ventas.filter((venta) => Number(venta.status) === 1),
    [data.ventas],
  )

  const ingresos = useMemo(
    () =>
      ventasActivas.reduce(
        (acc, venta) => acc + (Number(venta.total) || 0),
        0,
      ),
    [ventasActivas],
  )

  const ultimasVentas = useMemo(
    () =>
      [...ventasActivas]
        .sort((a, b) => {
          const fechaA = new Date(a.fecha).getTime() || 0
          const fechaB = new Date(b.fecha).getTime() || 0
          return fechaA - fechaB || Number(a.id_venta || 0) - Number(b.id_venta || 0)
        })
        .slice(-4)
        .reverse(),
    [ventasActivas],
  )

  const stockCritico = useMemo(
    () =>
      data.productos
        .filter((producto) => Number(producto.stock_actual) <= STOCK_THRESHOLD)
        .slice(0, 5),
    [data.productos],
  )

  // Serie real de los últimos 7 días, derivada de las ventas activas.
  const serieIngresos = useMemo(() => {
    const hoy = new Date()

    return Array.from({ length: 7 }, (_, index) => {
      const dia = new Date(hoy)
      dia.setDate(hoy.getDate() - (6 - index))
      const key = localKey(dia)

      const total = ventasActivas
        .filter((venta) => String(venta.fecha || '').slice(0, 10) === key)
        .reduce((acc, venta) => acc + (Number(venta.total) || 0), 0)

      return {
        name: dayFormatter.format(dia).replace('.', ''),
        total,
      }
    })
  }, [ventasActivas])

  const valor = (tieneError, contenido) => {
    if (loading) return '…'
    if (tieneError) return <span className="home-value-text">No disponible</span>
    return contenido
  }

  return (
    <div className="pg">
      <div className="pg-header">
        <div>
          <h1 className="pg-title">Dashboard</h1>
          <p className="pg-sub">
            Resumen operativo y comercial de Asadero La 75
          </p>
        </div>
      </div>

      <div className="home-grid">
        <div className="home-card">
          <div className="home-icon ingresos">
            <DollarSign size={20} aria-hidden="true" />
          </div>
          <div className="home-label">Ingresos · ventas activas</div>
          <div className="pg-value pg-value--money">
            {valor(errors.ventas, formatCOP(ingresos))}
          </div>
          <p className="home-kpi-hint">Acumulado</p>
        </div>

        <div className="home-card">
          <div className="home-icon ventas">
            <ShoppingCart size={20} aria-hidden="true" />
          </div>
          <div className="home-label">Ventas activas</div>
          <div className="pg-value">
            {valor(errors.ventas, ventasActivas.length)}
          </div>
        </div>

        <div className="home-card">
          <div className="home-icon productos">
            <Package size={20} aria-hidden="true" />
          </div>
          <div className="home-label">Productos registrados</div>
          <div className="pg-value">
            {valor(errors.productos, data.productos.length)}
          </div>
        </div>

        <div className="home-card">
          <div className="home-icon users">
            <Users size={20} aria-hidden="true" />
          </div>
          <div className="home-label">Usuarios registrados</div>
          <div className="pg-value">
            {valor(errors.usuarios, data.usuarios.length)}
          </div>
        </div>
      </div>

      <div className="home-chart">
        <div className="home-section-header">
          <TrendingUp size={20} className="users" aria-hidden="true" />
          <span className="home-section-title">Ingresos de los últimos 7 días</span>
        </div>

        {errors.ventas ? (
          <p className="home-empty" role="status">
            No se pudieron cargar las ventas.
          </p>
        ) : loading ? (
          <p className="home-empty" role="status">
            Cargando resumen…
          </p>
        ) : ventasActivas.length === 0 ? (
          <p className="home-empty">Sin ventas activas en los últimos 7 días.</p>
        ) : (
          <ResponsiveContainer width="100%" height={260}>
            <BarChart
              data={serieIngresos}
              margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#1f2a44" vertical={false} />
              <XAxis
                dataKey="name"
                stroke="#7c879a"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="#7c879a"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => formatCOP(value)}
                width={92}
              />
              <Tooltip
                cursor={{ fill: '#111c33' }}
                contentStyle={{
                  background: '#111c33',
                  border: '1px solid #1f2a44',
                  borderRadius: '8px',
                }}
                itemStyle={{ color: '#e5e7eb' }}
                formatter={(value) => [formatCOP(value), 'Ingresos']}
              />
              <Bar dataKey="total" fill="#2563eb" radius={[6, 6, 0, 0]} barSize={36} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      <div className="home-split">
        <div className="home-panel">
          <div className="home-section-header">
            <Clock size={19} className="ventas" aria-hidden="true" />
            <span className="home-section-title">Últimas ventas activas</span>
            <Link to="/ventas" className="home-link">
              Ver ventas →
            </Link>
          </div>

          <div className="home-table-wrap">
            <table className="home-table">
              <thead>
                <tr>
                  <th scope="col">Pedido</th>
                  <th scope="col">Fecha</th>
                  <th scope="col">Total</th>
                  <th scope="col">Estado</th>
                </tr>
              </thead>
              <tbody>
                {errors.ventas ? (
                  <tr>
                    <td colSpan={4} className="home-empty" role="status">
                      No se pudieron cargar las ventas.
                    </td>
                  </tr>
                ) : ultimasVentas.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="home-empty">
                      Sin ventas registradas.
                    </td>
                  </tr>
                ) : (
                  ultimasVentas.map((venta) => (
                    <tr key={venta.id_venta ?? venta.id}>
                      <td className="home-strong">
                        {venta.cliente ||
                          venta.nombre_cliente ||
                          `#${venta.id_venta ?? venta.id ?? '-'}`}
                      </td>
                      <td className="home-muted">
                        {venta.fecha ? dateFormatter.format(new Date(venta.fecha)) : '-'}
                      </td>
                      <td className="home-money">{formatCOP(venta.total)}</td>
                      <td>
                        <span className="home-badge success">
                          {venta.estado || 'Activa'}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="home-panel">
          <div className="home-section-header">
            <AlertTriangle size={19} className="alerta" aria-hidden="true" />
            <span className="home-section-title">Alertas de inventario bajo</span>
            <Link to="/productos" className="home-link">
              Ver productos →
            </Link>
          </div>

          {errors.productos ? (
            <p className="home-empty" role="status">
              No se pudo cargar el inventario.
            </p>
          ) : stockCritico.length > 0 ? (
            <div className="home-critical-list">
              {stockCritico.map((producto) => (
                <div
                  className="home-critical-item"
                  key={producto.id_producto ?? producto.id}
                >
                  <span className="home-critical-name">{producto.nombre}</span>
                  <span className="home-critical-stock">
                    Quedan: {producto.stock_actual} {producto.unidad_medida || 'Und'}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="home-empty">Todo el inventario se encuentra al día.</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default Home