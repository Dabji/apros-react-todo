import { useState } from 'react';

/**
 * Formulario controlado para añadir tareas.
 *
 * Validación preventiva: rechaza cadenas vacías o compuestas solo por
 * espacios (`.trim()`). El botón se deshabilita mientras no haya texto útil.
 */
export default function TodoForm({ onAdd }) {
  const [valor, setValor] = useState('');

  const esValido = valor.trim().length > 0;

  function handleSubmit(e) {
    e.preventDefault();
    if (!esValido) return;
    onAdd(valor);
    setValor('');
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit} noValidate>
      <label className="sr-only" htmlFor="nueva-tarea">
        Nueva tarea
      </label>
      <input
        id="nueva-tarea"
        type="text"
        className="todo-form__input"
        placeholder="¿Qué necesitas hacer?"
        value={valor}
        onChange={(e) => setValor(e.target.value)}
        autoComplete="off"
      />
      <button
        type="submit"
        className="btn btn--primary"
        disabled={!esValido}
        aria-label="Agregar tarea"
      >
        Agregar
      </button>
    </form>
  );
}
