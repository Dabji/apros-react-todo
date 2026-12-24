# 🎓 Aprende con APROS To-Do / Learn with APROS To-Do

> **ES:** Guía de estudio del repositorio: el reto, las decisiones y ejercicios para practicar.
> **EN:** A study guide to this repository: the challenge, the decisions and exercises to practice.

---

# 🇪🇸 Español

**APROS To-Do** es una lista de tareas hecha con React. Es pequeña a propósito: un hook, cinco componentes y siete pruebas. Conviene conocer lo básico de JavaScript y React.

## 🎯 El reto

> ¿Cómo guardar las tareas entre visitas sin mezclar esa lógica con la interfaz?

## Paso 1: Un hook para los datos

Abre [`useTodos.js`](src/hooks/useTodos.js). Ahí están la lista, las tres acciones (agregar, marcar, eliminar) y el guardado. [`TodoApp`](src/components/TodoApp.jsx) lo usa y reparte valores; los demás componentes no saben que existe `localStorage`.

> **Aprendizaje clave:** separa lo que la app sabe de lo que la app muestra.

## Paso 2: Leer una sola vez

`useState(cargarEstadoInicial)` recibe la función, no su resultado. React la ejecuta al montar el componente, en vez de leer el navegador en cada render.

> **Aprendizaje clave:** pasar `fn` y pasar `fn()` no es lo mismo.

## Paso 3: Desconfiar de lo guardado

`localStorage` puede estar bloqueado, vacío o con un texto dañado. Por eso la lectura está dentro de un `try` y, si algo falla, se usan las tareas iniciales.

> **Aprendizaje clave:** lo que viene de fuera del código puede llegar roto.

## Paso 4: Devolver una lista nueva

`addTodo` usa `[...prev, nueva]`, `toggleTodo` usa `map` y `deleteTodo` usa `filter`. Ninguna cambia la lista anterior, y así React detecta que algo cambió.

> **Aprendizaje clave:** en React, el estado se reemplaza; no se edita.

## Paso 5: ¿Dónde queda el foco?

Al eliminar una tarea con el teclado, su botón desaparece y el foco se pierde. En [`TodoItem`](src/components/TodoItem.jsx), `moverFoco()` lo pasa antes a la tarea vecina o, si era la última, al campo de texto.

> **Aprendizaje clave:** prueba tu interfaz sin ratón. Los problemas aparecen enseguida.

## Paso 6: Publicar en una subruta

GitHub Pages sirve el sitio en `/apros-react-todo/`, no en la raíz. La opción `base` de [`vite.config.js`](vite.config.js) ajusta las rutas y [`deploy.yml`](.github/workflows/deploy.yml) publica cada cambio de `main`.

> **Aprendizaje clave:** que funcione en `localhost` no significa que funcione publicado.

## 🧪 Ejercicios

1. Escribe `esto no es JSON` en la clave `apros.todos` del navegador y recarga. ¿Qué ves?
2. Cambia `useState(cargarEstadoInicial)` por `useState(cargarEstadoInicial())` y cuenta cuántas veces se lee.
3. Añade filtros para ver todas, pendientes o completadas sin guardar otra lista en el estado.
4. Permite editar el texto de una tarea y decide a dónde va el foco al terminar.
5. Haz que dos pestañas abiertas se mantengan iguales. Pista: el evento `storage`.

## 📚 Para seguir

- El [README](README.md) cuenta qué hace el proyecto y cómo ejecutarlo.
- Las [pruebas](tests/todo.spec.js) describen el comportamiento esperado, caso por caso.
- La documentación de React sobre [hooks propios](https://es.react.dev/learn/reusing-logic-with-custom-hooks).

---

---

# 🇺🇸 English

**APROS To-Do** is a task list built with React. It is small on purpose: one hook, five components and seven tests. Basic JavaScript and React are enough.

## 🎯 The challenge

> How do you keep tasks between visits without mixing that logic into the interface?

## Step 1: One hook for the data

[`useTodos.js`](src/hooks/useTodos.js) holds the list, the three actions and the saving. [`TodoApp`](src/components/TodoApp.jsx) uses it and passes values down; no other component knows about `localStorage`.

> **Key takeaway:** separate what the app knows from what it shows.

## Step 2: Read once

`useState(cargarEstadoInicial)` receives the function, not its result, so React runs it when mounting instead of on every render.

> **Key takeaway:** passing `fn` is not the same as passing `fn()`.

## Step 3: Do not trust stored data

`localStorage` may be blocked, empty or corrupted. Reading happens inside a `try`, with the initial tasks as a fallback.

> **Key takeaway:** anything from outside your code can arrive broken.

## Step 4: Return a new list

Adding uses spread, toggling uses `map` and deleting uses `filter`. None of them changes the previous list.

> **Key takeaway:** in React you replace state; you do not edit it.

## Step 5: Where does focus go?

Deleting a task with the keyboard removes the focused button. `moverFoco()` in [`TodoItem`](src/components/TodoItem.jsx) first moves focus to a neighboring task or to the text field.

> **Key takeaway:** try your interface without a mouse.

## Step 6: Publish under a subpath

GitHub Pages serves the site from `/apros-react-todo/`. The `base` option in [`vite.config.js`](vite.config.js) fixes the paths and [`deploy.yml`](.github/workflows/deploy.yml) publishes every change to `main`.

> **Key takeaway:** working on `localhost` does not mean working in production.

## 🧪 Exercises

1. Write `not JSON` into the `apros.todos` key in your browser and reload. What do you see?
2. Replace `useState(cargarEstadoInicial)` with `useState(cargarEstadoInicial())` and count the reads.
3. Add filters for all, pending and completed tasks without storing a second list.
4. Let people edit a task and decide where focus goes afterwards.
5. Keep two open tabs in sync. Hint: the `storage` event.
