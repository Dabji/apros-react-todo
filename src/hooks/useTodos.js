import { useEffect, useMemo, useState } from 'react';

/**
 * Datos iniciales provistos por la empresa. Se usan solo la primera vez
 * (cuando localStorage está vacío).
 */
const tareasIniciales = [
  { id: 1, texto: 'Revisar diseño responsive', completada: false },
  { id: 2, texto: 'Validar formulario de contacto', completada: false },
  { id: 3, texto: 'Actualizar contenido del sitio web', completada: true },
];

const STORAGE_KEY = 'apros.todos';

/**
 * Lectura elástica del estado persistido.
 *
 * - Si localStorage no está disponible (SSR, modo privado) o el JSON está
 *   corrupto, se cae con gracia a los datos iniciales en vez de romper la app.
 * - Se valida que lo recuperado sea un arreglo.
 */
function cargarEstadoInicial() {
  if (typeof window === 'undefined' || !window.localStorage) {
    return tareasIniciales;
  }

  try {
    const guardado = window.localStorage.getItem(STORAGE_KEY);
    if (!guardado) {
      return tareasIniciales;
    }
    const parseado = JSON.parse(guardado);
    return Array.isArray(parseado) ? parseado : tareasIniciales;
  } catch {
    return tareasIniciales;
  }
}

/**
 * Custom Hook que centraliza TODO el estado y las mutaciones del To-Do.
 *
 * Principios:
 *  - Inmutabilidad: cada mutación devuelve un arreglo/objeto nuevo (spread),
 *    nunca se muta el estado existente.
 *  - Persistencia automática: un useEffect sincroniza con localStorage en
 *    cada cambio de `todos`.
 *  - Lógica desacoplada de la presentación: los componentes solo consumen
 *    lo que este hook expone.
 *
 * @returns {{
 *   todos: Array<{id:number, texto:string, completada:boolean}>,
 *   addTodo: (texto: string) => void,
 *   toggleTodo: (id: number) => void,
 *   deleteTodo: (id: number) => void,
 *   totalTodos: number,
 *   completedTodos: number,
 * }}
 */
export function useTodos() {
  const [todos, setTodos] = useState(cargarEstadoInicial);

  // Persistencia automática: se ejecuta ante cualquier cambio del estado.
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch {
      // Si el almacenamiento falla (cuota/modo privado) la app sigue operando.
    }
  }, [todos]);

  /**
   * Añade una tarea. Ignora cadenas vacías o de solo espacios.
   * El id se deriva del máximo actual + 1 para evitar colisiones.
   */
  function addTodo(texto) {
    const limpio = texto.trim();
    if (!limpio) {
      return;
    }

    setTodos((prev) => {
      const nuevoId = prev.length ? Math.max(...prev.map((t) => t.id)) + 1 : 1;
      const nueva = { id: nuevoId, texto: limpio, completada: false };
      return [...prev, nueva]; // copia inmutable
    });
  }

  /** Alterna el estado `completada` de una tarea, sin mutar las demás. */
  function toggleTodo(id) {
    setTodos((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, completada: !t.completada } : t
      )
    );
  }

  /** Elimina una tarea filtrando hacia un arreglo nuevo. */
  function deleteTodo(id) {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  // Propiedades derivadas: se recalculan en cada render (memoizadas por costo).
  const totalTodos = todos.length;
  const completedTodos = useMemo(
    () => todos.filter((t) => t.completada).length,
    [todos]
  );

  return {
    todos,
    addTodo,
    toggleTodo,
    deleteTodo,
    totalTodos,
    completedTodos,
  };
}
