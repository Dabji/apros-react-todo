// @ts-check
import { test } from '@playwright/test';

/**
 * Capturas del README: npm run shots
 */

test('captura escritorio', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: 'docs/media/escritorio.png' });
});

test('captura móvil', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./');
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: 'docs/media/movil.png', fullPage: true });
});

test('captura con progreso (interacción)', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  await page.getByLabel('Nueva tarea').fill('Desplegar en GitHub Pages');
  await page.getByRole('button', { name: 'Agregar tarea' }).click();
  await page.getByRole('checkbox', { name: 'Revisar diseño responsive' }).check();
  await page.waitForTimeout(400); // deja correr la transición de la barra
  await page.screenshot({ path: 'docs/media/progreso.png' });
});

test('captura sin tareas', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  for (let i = 0; i < 3; i++) {
    await page.getByRole('button', { name: /^Eliminar tarea/ }).first().click();
  }
  await page.waitForTimeout(400);
  await page.screenshot({ path: 'docs/media/vacia.png' });
});
