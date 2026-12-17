// @ts-check
import { defineConfig, devices } from '@playwright/test'

const baseURL = process.env.E2E_BASE_URL || 'http://localhost:5173'
const apiURL = process.env.E2E_API_URL || 'http://127.0.0.1:8001/api'

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL,
    trace: 'on-first-retry',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: [
    {
      command: 'npm run dev -- --host 127.0.0.1 --port 5173',
      url: baseURL,
      reuseExistingServer: !process.env.CI,
      timeout: 120000,
      env: { VITE_API_URL: apiURL },
    },
    ...(process.env.E2E_API_URL
      ? []
      : [
          {
            command:
              'php ../Sistema-Asadero-La75/artisan serve --host=127.0.0.1 --port=8001',
            url: 'http://127.0.0.1:8001/up',
            reuseExistingServer: !process.env.CI,
            timeout: 120000,
            env: {
              APP_ENV: 'testing',
              DB_HOST: '127.0.0.1',
              DB_DATABASE: 'asadero_la75_testing',
              DB_USERNAME: 'root',
              DB_PASSWORD: '',
            },
          },
        ]),
  ],
})