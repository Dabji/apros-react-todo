/**
 * Al eliminar una tarea, su botón desaparece y el foco del teclado se perdería.
 * Se pasa antes al botón de la tarea vecina o, si era la última, al campo de texto.
 */
function moverFoco(boton) {
  const fila = boton.closest('li');
  const vecina = fila.nextElementSibling ?? fila.previousElementSibling;
  const destino =
    vecina?.querySelector('.todo-item__delete') ??
    document.getElementById('nueva-tarea');
  destino?.focus();
}

/**
 * Tarjeta de una tarea individual.
 *
 * - Checkbox accesible para alternar "completada" (cambia el estado visual).
 * - Botón de eliminar con `aria-label` descriptivo.
 * - Las micro-animaciones (entrada/completado) viven en app.css.
 */
export default function TodoItem({ todo, onToggle, onDelete }) {
  const { id, texto, completada } = todo;
  const checkboxId = `todo-${id}`;

  return (
    <li className={`todo-item ${completada ? 'todo-item--done' : ''}`}>
      <input
        id={checkboxId}
        type="checkbox"
        className="todo-item__checkbox"
        checked={completada}
        onChange={() => onToggle(id)}
      />
      <label htmlFor={checkboxId} className="todo-item__text">
        {texto}
      </label>

      <button
        type="button"
        className="todo-item__delete"
        onClick={(e) => {
          moverFoco(e.currentTarget);
          onDelete(id);
        }}
        aria-label={`Eliminar tarea: ${texto}`}
        title="Eliminar"
      >
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
          <path
            fill="currentColor"
            d="M9 3h6a1 1 0 0 1 1 1v1h4a1 1 0 1 1 0 2h-1v12a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V7H4a1 1 0 0 1 0-2h4V4a1 1 0 0 1 1-1Zm1 2v0h4V5h-4Zm-3 2v12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V7H7Zm3 3a1 1 0 0 1 1 1v6a1 1 0 1 1-2 0v-6a1 1 0 0 1 1-1Zm4 0a1 1 0 0 1 1 1v6a1 1 0 1 1-2 0v-6a1 1 0 0 1 1-1Z"
          />
        </svg>
      </button>
    </li>
  );
}
