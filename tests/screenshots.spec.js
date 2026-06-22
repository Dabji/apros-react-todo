// @ts-check
import { test } from '@playwright/test';

/**
 * Genera capturas para el README. Ejecutar con:
 *   npx playwright test screenshots --project=chromium
 */

test('captura escritorio', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: 'docs/screenshots/desktop-view.png' });
});

test('captura móvil', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./');
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: 'docs/screenshots/mobile-view.png', fullPage: true });
});

test('captura con progreso (interacción)', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  await page.getByLabel('Nueva tarea').fill('Desplegar en GitHub Pages');
  await page.getByRole('button', { name: 'Agregar tarea' }).click();
  await page.getByRole('checkbox', { name: 'Revisar diseño responsive' }).check();
  await page.waitForTimeout(400); // deja correr la transición de la barra
  await page.screenshot({ path: 'docs/screenshots/progress-view.png' });
});
