<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="public/logo-apros-blanco.png" />
  <img src="docs/media/logo-apros-color.png" alt="Logo de APROS" width="280" />
</picture>

# APROS To-Do

**Lista de tareas con progreso en vivo**

Agrega, completa y elimina tareas. Al volver, siguen donde las dejaste.

<img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19" />
<img src="https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 8" />
<a href="https://github.com/Dabji/apros-react-todo/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/Dabji/apros-react-todo/ci.yml?branch=develop&style=for-the-badge&label=Pruebas" alt="Estado de las pruebas" /></a>
<a href="https://github.com/Dabji/apros-react-todo/actions/workflows/deploy.yml"><img src="https://img.shields.io/github/actions/workflow/status/Dabji/apros-react-todo/deploy.yml?branch=main&style=for-the-badge&label=Deploy" alt="Estado del despliegue" /></a>
<a href="LICENSE"><img src="https://img.shields.io/badge/Licencia-MIT-15f2c6?style=for-the-badge" alt="Licencia MIT" /></a>

### 🌐 [Abrir la lista de tareas](https://dabji.github.io/apros-react-todo/)

<img src="docs/media/demo.gif" alt="Recorrido: agregar una tarea, completar varias, eliminar una y llegar al 100 %" width="760" />

[🧭 Qué es](#-qué-es) · [📸 Galería](#-galería) · [🧱 Arquitectura](#-arquitectura) · [🔧 Decisiones](#-decisiones) · [✅ Pruebas](#-pruebas) · [🚀 Pruébala](#-pruébala-en-tu-equipo) · [👤 Autoría](#-autoría) · [🇺🇸 English](#-english)

</div>

---

## 🧭 Qué es

La parte de React de la **prueba técnica con la que entré a [APROS](https://apros.pe/)**, una consultora digital de Perú. El encargo era una lista de tareas que contara cuántas hay y cuántas están completas.

|                             |                                                             |
| --------------------------- | ----------------------------------------------------------- |
| ➕ **Agregar**              | Sin aceptar tareas vacías o con solo espacios               |
| ☑️ **Completar y eliminar** | El contador y la barra de progreso se actualizan al momento |
| 💾 **Guardado automático**  | Las tareas siguen ahí al recargar o al volver otro día      |
| ⌨️ **Uso con teclado**      | El foco no se pierde al eliminar una tarea                  |
| 📱 **Adaptable**            | Funciona igual en móvil y en escritorio                     |

> [!NOTE]
> Las tareas se guardan en tu navegador y no se envían a ningún servidor. Tampoco se sincronizan entre dispositivos.

La otra mitad de la prueba es un tema de WordPress: [apros-landing-theme](https://github.com/Dabji/apros-landing-theme).

## 📸 Galería

<table>
<tr>
<td align="center" width="50%"><img src="docs/media/progreso.png" alt="Cuatro tareas, dos de ellas completas" /><br /><sub>Con tareas completas</sub></td>
<td align="center" width="50%"><img src="docs/media/vacia.png" alt="Mensaje cuando no hay tareas" /><br /><sub>Sin tareas</sub></td>
</tr>
</table>

<details>
<summary><b>📱 En el móvil</b></summary>

<p align="center"><img src="docs/media/movil.png" alt="Lista de tareas en móvil" width="300" /></p>

</details>

## 🧱 Arquitectura

Todo ocurre en el navegador. El hook `useTodos` guarda las tareas y sabe cómo cambiarlas; los componentes las muestran y avisan de cada acción.

```mermaid
flowchart LR
  hook["🧠 useTodos<br/>tareas, acciones y contadores"] --> app["📦 TodoApp"]
  app --> form["➕ TodoForm"]
  app --> stats["📊 TodoStats"]
  app --> list["📋 TodoList"] --> item["☑️ TodoItem"]
  form -->|"agregar"| hook
  item -->|"marcar o eliminar"| hook
  hook <-->|"guarda y recupera"| ls[("💾 localStorage")]
```

<details>
<summary><b>📁 Estructura de carpetas</b></summary>

```text
src/
├── hooks/useTodos.js   Tareas, acciones y guardado
├── components/         TodoApp · TodoForm · TodoList · TodoItem · TodoStats
└── styles/app.css      Colores de marca y diseño
tests/                  Pruebas y capturas con Playwright
docs/media/             Imágenes del README
```

</details>

## 🔧 Decisiones

- **Los datos viven en un solo hook.** Ningún componente sabe que existe `localStorage`, así que cambiar dónde se guarda afecta a un archivo.
- **Si lo guardado no se puede leer, la app arranca igual.** Vuelve a las tareas iniciales en vez de mostrar un error.
- **Cada cambio crea una lista nueva.** La anterior no se modifica, que es lo que React espera.
- **Los contadores se calculan.** No hay un segundo número guardado que pueda quedar desactualizado.
- **El foco se mueve antes de eliminar.** Quien usa teclado sigue en la tarea vecina, no al principio de la página.

## ✅ Pruebas

[Playwright](https://playwright.dev/) ejecuta siete casos en **Chromium y WebKit**, y levanta el servidor por su cuenta.

| Caso             | Qué comprueba                                         |
| ---------------- | ----------------------------------------------------- |
| Carga inicial    | Las tres tareas de la prueba y el progreso al 33 %    |
| Agregar          | La tarea aparece, el campo se limpia y el total sube  |
| Completar        | Cambia el aspecto y se recalcula el progreso          |
| Eliminar         | La tarea desaparece y el total baja                   |
| Recargar         | Lo agregado sigue ahí                                 |
| Foco del teclado | Pasa a la tarea vecina y, al final, al campo de texto |
| Texto en blanco  | No crea ninguna tarea                                 |

## 🚀 Pruébala en tu equipo

Necesitas **Node.js 22** o superior.

```bash
git clone https://github.com/Dabji/apros-react-todo.git
cd apros-react-todo
npm ci
npm run dev
```

Abre <http://localhost:5173/apros-react-todo/>.

| Comando         | Qué hace                                                                      |
| --------------- | ----------------------------------------------------------------------------- |
| `npm run dev`   | Servidor de desarrollo                                                        |
| `npm run build` | Compila el sitio en `dist/`                                                   |
| `npm run lint`  | Revisa el código con ESLint                                                   |
| `npm test`      | Ejecuta las pruebas. La primera vez: `npx playwright install chromium webkit` |
| `npm run shots` | Vuelve a generar las capturas                                                 |

GitHub Actions prueba cada Pull Request y publica cada cambio de `main`. ¿Quieres estudiar el código o proponer un cambio? Empieza por [LEARN.md](LEARN.md) o por la [guía de contribución](CONTRIBUTING.md).

## 👤 Autoría

<table><tr>
<td align="center" width="260"><a href="https://github.com/Dabji"><img src="https://github.com/Dabji.png?size=120" width="64" alt="Dabji" /><br /><sub><b>Juan David Ordoñez</b></sub></a><br /><sub>Developer Junior en <a href="https://apros.pe/nosotros/">APROS</a></sub></td>
</tr></table>

## 📄 Licencia

Código bajo [licencia MIT](LICENSE). El nombre y el logo de APROS pertenecen a APROS y **no** están incluidos en esa licencia. Es un proyecto personal, no un producto oficial de la empresa.

---

<div align="center">

## 🇺🇸 English

</div>

**APROS To-Do** is a task list with live progress. It is the React half of the technical test that got me hired at [APROS](https://apros.pe/), a digital consultancy in Peru. **[Open the live site](https://dabji.github.io/apros-react-todo/)** (in Spanish).

- ➕ **Add tasks**, with blank text rejected
- ☑️ **Complete and delete**, with the counter and progress bar updating right away
- 💾 **Saved automatically** in your browser, never sent to a server
- ⌨️ **Keyboard friendly**: focus is not lost when a task is deleted

**Engineering highlights**

- One hook, `useTodos`, owns the data and its storage; components only display it.
- Unreadable storage falls back to the initial tasks instead of breaking the app.
- Seven Playwright cases run on Chromium and WebKit for every pull request.
- GitHub Actions publishes `main` to GitHub Pages.

**Run it:** `npm ci && npm run dev` with Node.js 22 or later, then open <http://localhost:5173/apros-react-todo/>. To study the code, start with [LEARN.md](LEARN.md).

Code under the [MIT License](LICENSE). The APROS name and logo belong to APROS and are not covered by it.
