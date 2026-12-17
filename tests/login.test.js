import process from 'node:process'
import { test, expect } from '@playwright/test'

const usuario = process.env.E2E_USER || 'qa_v2'
const password = process.env.E2E_PASSWORD || 'QaV2pass123'

test.describe('Autenticación de la aplicación', () => {
  test('muestra el formulario de acceso', async ({ page }) => {
    await page.goto('/')

    await expect(page.getByLabel('Usuario')).toBeVisible()
    await expect(page.getByLabel('Contraseña', { exact: true })).toBeVisible()
    await expect(
      page.getByRole('button', { name: 'Iniciar sesión' }),
    ).toBeVisible()
  })

  test('rechaza credenciales inválidas', async ({ page }) => {
    await page.goto('/')

    await page.getByLabel('Usuario').fill(usuario)
    await page.getByLabel('Contraseña', { exact: true }).fill('credencial-incorrecta')
    await page.getByRole('button', { name: 'Iniciar sesión' }).click()

    await expect(page).toHaveURL(/\/$/)
    await expect(page.getByText(/Credenciales incorrectas/)).toBeVisible()
  })

  test('inicia sesión y navega al dashboard', async ({ page }) => {
    await page.goto('/')

    await page.getByLabel('Usuario').fill(usuario)
    await page.getByLabel('Contraseña', { exact: true }).fill(password)
    await page.getByRole('button', { name: 'Iniciar sesión' }).click()

    await expect(page).toHaveURL(/\/home$/)
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible()
  })

  test('redirige al login si se visita una ruta privada sin sesión', async ({
    page,
  }) => {
    await page.goto('/home')

    await expect(page).toHaveURL(/\/$/)
  })
})