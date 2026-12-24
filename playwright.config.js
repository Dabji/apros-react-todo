// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * Config E2E de la app To-Do (React + Vite).
 *
 * `webServer` levanta el dev server de Vite y lo destruye al terminar, de modo
 * que `npx playwright test` es 100% autónomo. `reuseExistingServer` evita
 * relanzarlo si ya está corriendo en local (pero siempre arranca limpio en CI).
 *
 * Vite usa `base: '/apros-react-todo/'`, así que la app vive en
 * http://localhost:5173/apros-react-todo/
 */
export default defineConfig({
  testDir: './tests',
  timeout: 30000,
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: [['list'], ['html', { open: 'never' }]],

  use: {
    baseURL: 'http://localhost:5173/apros-react-todo/',
    trace: 'retain-on-failure',
  },

  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] }, testIgnore: '**/screenshots.spec.js' },
    { name: 'webkit', use: { ...devices['Desktop Safari'] }, testIgnore: '**/screenshots.spec.js' },
    { name: 'capturas', use: { ...devices['Desktop Chrome'] }, testMatch: '**/screenshots.spec.js' },
  ],

  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:5173/apros-react-todo/',
    reuseExistingServer: !process.env.CI,
    timeout: 60000,
  },
});
