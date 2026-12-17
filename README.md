# Sistema Asadero La 75 — Frontend

SPA en **React 19 / Vite 6** para el punto de venta del asadero: dashboard, usuarios, roles, proveedores, categorías, productos, ventas y compras. Comunica con la API Laravel mediante Axios y tokens Bearer de Sanctum.

## Requisitos

- Node 20+ y npm.
- Backend en ejecución (ver `../Sistema-Asadero-La75/README.md`).

## Instalación

```bash
npm ci
cp .env.example .env.local
# Editar VITE_API_URL con la URL base de la API (termina en /api)
npm run dev
```

`VITE_API_URL` es obligatoria: si falta, la aplicación falla con un mensaje claro en lugar de apuntar silenciosamente a un entorno remoto. `.env.local` está ignorado por Git; **no versionar credenciales**.

## Scripts

| Comando | Uso |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción |
| `npm run lint` | ESLint |
| `npm run test:e2e` | Playwright (Chromium) |

## Autenticación y roles

- El login guarda el token en `localStorage` mediante `src/utils/session.js`.
- `AuthContext` valida la sesión con `GET /api/me` al arrancar y ofrece `login`/`logout`.
- El interceptor de `src/api/api.js` cierra la sesión en 401 y muestra "acceso denegado" en 403.
- Roles: **1 Administrador**, **2 Cajero**, **3 Compras**. Las rutas y el menú se condicionan con `RoleRoute`/`navItems`.
- Las páginas se cargan con `React.lazy`/`Suspense` para no incluirlas todas en el bundle inicial.

## Módulos

| Ruta | Módulo |
|---|---|
| `/` | Login |
| `/home` | Dashboard (KPIs, serie de 7 días, stock crítico) |
| `/usuarios`, `/roles` | Administración (rol 1) |
| `/proveedores`, `/categorias` | Inventario (roles 1, 3) |
| `/productos` | Catálogo; solo lectura para cajero |
| `/ventas`, `/ventas/nueva` | Roles 1, 2 |
| `/compras`, `/compras/nueva` | Roles 1, 3 |

## Diseño

Fuente de verdad visual: `src/styles/variables.css`, documentada en `../docs/DESIGN_TOKENS.md`. Se usan tokens CSS, componentes compartidos (`Table`, `Modal`, `FormField`, `CrudPage`, hooks) y una sola entrada de estilos en `src/main.jsx`.

## Pruebas E2E

```bash
npm run test:e2e
```

Playwright levanta el frontend y, si no se define `E2E_API_URL`, el backend Local (requiere MySQL y la BD `asadero_la75_testing`). Variables:

- `E2E_BASE_URL` (por defecto `http://localhost:5173` — usar `localhost`, no `127.0.0.1`, por CORS).
- `E2E_API_URL` (por defecto `http://127.0.0.1:8001/api`).
- `E2E_USER` / `E2E_PASSWORD` (usuario de prueba controlado).

En CI, los secrets `E2E_API_URL`, `E2E_USER` y `E2E_PASSWORD` deben apuntar a un backend de prueba; el workflow también ejecuta `lint` y `build`.

## Despliegue y limitaciones

- `vercel.json` reescribe todas las rutas a `index.html` (SPA). El APK en `public/apk/` depende del hosting para servirse como binario.
- CORS del backend permite `http://localhost:5173` y el dominio de Vercel; otros orígenes requieren cambiar `config/cors.php`.
- Deuda conocida: bundle único de ~795 kB, dashboard calculado en cliente y listados sin paginación server-side (ver `../auditoria/informes/PROJECT_ASSESSMENT_V2.md`).