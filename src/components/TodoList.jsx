import TodoItem from './TodoItem.jsx';

/**
 * Contenedor iterativo de tareas.
 *
 * Si la lista está vacía muestra un estado vacío semántico (`role="status"`)
 * en lugar de una `<ul>` sin elementos.
 */
export default function TodoList({ todos, onToggle, onDelete }) {
  if (todos.length === 0) {
    return (
      <p className="todo-empty" role="status">
        No hay tareas todavía. Agrega la primera arriba. ✨
      </p>
    );
  }

  return (
    <ul className="todo-list" aria-label="Lista de tareas">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
