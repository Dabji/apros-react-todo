// @ts-check
import { test, expect } from '@playwright/test';

/**
 * Suite E2E de la To-Do App (APROS).
 *
 * Cada test corre en un contexto aislado de Playwright, por lo que localStorage
 * arranca vacío y la app carga siempre las 3 tareas iniciales del requerimiento.
 * Eso hace los casos deterministas.
 */

const item = (page) => page.locator('.todo-item');
const completedCount = (page) => page.locator('.todo-stats__count strong');
const totalText = (page) => page.locator('.todo-stats__count');

test.beforeEach(async ({ page }) => {
  await page.goto('./');
});

// Caso 1 — Carga inicial obligatoria.
test('renderiza las 3 tareas iniciales y métricas 1 / 3', async ({ page }) => {
  await expect(item(page)).toHaveCount(3);

  await expect(page.getByText('Revisar diseño responsive')).toBeVisible();
  await expect(page.getByText('Validar formulario de contacto')).toBeVisible();
  await expect(page.getByText('Actualizar contenido del sitio web')).toBeVisible();

  // Panel de métricas: 1 completada de 3.
  await expect(completedCount(page)).toHaveText('1');
  await expect(totalText(page)).toContainText('3');

  // La barra de progreso refleja ~33%.
  const ancho = await page.locator('.progress-fill').evaluate((el) => el.style.width);
  expect(ancho).toBe('33%');
});

// Caso 2 — Flujo de inserción.
test('agrega una tarea, limpia el input e incrementa el total', async ({ page }) => {
  const input = page.getByLabel('Nueva tarea');
  await input.fill('Implementar suite de testing');
  await page.getByRole('button', { name: 'Agregar tarea' }).click();

  await expect(input).toHaveValue(''); // input controlado limpio
  await expect(page.getByText('Implementar suite de testing')).toBeVisible();
  await expect(item(page)).toHaveCount(4);
  await expect(totalText(page)).toContainText('4');
});

// Caso 3 — Control de estado (toggle).
test('marcar completada recalcula las métricas en tiempo real', async ({ page }) => {
  await expect(completedCount(page)).toHaveText('1');

  // Tarea inicialmente incompleta.
  await page.getByRole('checkbox', { name: 'Revisar diseño responsive' }).check();

  const fila = page.locator('.todo-item', { hasText: 'Revisar diseño responsive' });
  await expect(fila).toHaveClass(/todo-item--done/);

  // 1 → 2 completadas.
  await expect(completedCount(page)).toHaveText('2');
  const ancho = await page.locator('.progress-fill').evaluate((el) => el.style.width);
  expect(ancho).toBe('67%');
});

// Caso 4 — Remoción completa.
test('eliminar una tarea quita el nodo y reduce el total', async ({ page }) => {
  await expect(item(page)).toHaveCount(3);

  await page
    .getByRole('button', { name: 'Eliminar tarea: Validar formulario de contacto' })
    .click();

  await expect(page.getByText('Validar formulario de contacto')).toHaveCount(0);
  await expect(item(page)).toHaveCount(2);
  await expect(totalText(page)).toContainText('2');
});

// Caso 5 — Resiliencia y persistencia (hook <-> localStorage).
test('una tarea agregada persiste tras recargar la página', async ({ page }) => {
  await page.getByLabel('Nueva tarea').fill('Tarea persistente');
  await page.getByRole('button', { name: 'Agregar tarea' }).click();
  await expect(item(page)).toHaveCount(4);

  await page.reload();

  // Tras el reload, el estado se rehidrata desde localStorage.
  await expect(page.getByText('Tarea persistente')).toBeVisible();
  await expect(item(page)).toHaveCount(4);
});

// Caso 6 — El foco del teclado no se pierde al eliminar.
test('al eliminar, el foco pasa a la tarea vecina y luego al campo', async ({ page }) => {
  const eliminar = (texto) =>
    page.getByRole('button', { name: `Eliminar tarea: ${texto}` });

  await eliminar('Revisar diseño responsive').press('Enter');
  await expect(eliminar('Validar formulario de contacto')).toBeFocused();

  await page.keyboard.press('Enter');
  await expect(eliminar('Actualizar contenido del sitio web')).toBeFocused();

  await page.keyboard.press('Enter');
  await expect(page.getByLabel('Nueva tarea')).toBeFocused();
  await expect(page.getByRole('status')).toBeVisible();
});

// Caso 7 — Un texto en blanco no crea tareas.
test('no agrega tareas vacías o con solo espacios', async ({ page }) => {
  await page.getByLabel('Nueva tarea').fill('   ');
  await expect(page.getByRole('button', { name: 'Agregar tarea' })).toBeDisabled();
  await page.getByLabel('Nueva tarea').press('Enter');
  await expect(item(page)).toHaveCount(3);
});
