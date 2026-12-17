import axios from "axios";
import { clearSession, getStoredToken } from "@/utils/session";

const baseURL = import.meta.env.VITE_API_URL

if (!baseURL) {
  throw new Error('VITE_API_URL no está definida. Copia .env.example a .env.local.')
}

const api = axios.create({
  baseURL,// C8: evita que "Cargando sesión…" quede indefinido si /me no responde.
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
    "Accept": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = getStoredToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// C2: la bandera solo se activa cuando efectivamente se va a redirigir. Así un 401
// recibido en "/" (que no redirige) no deja marcada la bandera y silencia los 401
// posteriores: tras un login nuevo cualquier 401 vuelve a redirigir a "/".
let redirectingToLogin = false;

export const resetSessionRedirectFlag = () => {
  redirectingToLogin = false;
};

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const requestUrl = error.config?.url || "";
    const isLoginRequest = requestUrl === "/login" || requestUrl.endsWith("/login");

    if (status === 401 && !isLoginRequest) {
      clearSession();

      // Evita redirecciones repetidas por varias peticiones que fallen a la vez.
      if (window.location.pathname !== "/" && !redirectingToLogin) {
        redirectingToLogin = true;
        window.location.replace("/");
      }
    }

    if (status === 403 && !isLoginRequest) {
      // La sesión sigue siendo válida: solo se informa de la falta de permisos.
      window.dispatchEvent(
        new CustomEvent("api:forbidden", { detail: { url: requestUrl } }),
      );
    }

    return Promise.reject(error);
  }
);

export default api;
