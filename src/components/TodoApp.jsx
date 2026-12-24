import { useTodos } from '../hooks/useTodos.js';
import TodoForm from './TodoForm.jsx';
import TodoList from './TodoList.jsx';
import TodoStats from './TodoStats.jsx';

/**
 * Contenedor principal. Invoca el Custom Hook y reparte props a los
 * componentes de presentación. No contiene lógica de estado propia.
 */
export default function TodoApp() {
  const {
    todos,
    addTodo,
    toggleTodo,
    deleteTodo,
    totalTodos,
    completedTodos,
  } = useTodos();

  return (
    <div className="app-shell">
      <header className="app-header">
        <a className="brand" href="https://apros.pe/">
          <img
            className="brand__logo"
            src={`${import.meta.env.BASE_URL}logo-apros-blanco.png`}
            alt="APROS"
            width="165"
            height="36"
          />
        </a>
        <span className="app-header__tag">Lista de Tareas</span>
      </header>

      <main className="app-card">
        <h1 className="app-title">Mis tareas</h1>
        <p className="app-subtitle">
          Organiza el trabajo del proyecto. Se guarda automáticamente en tu
          navegador.
        </p>

        <TodoForm onAdd={addTodo} />
        <TodoStats total={totalTodos} completed={completedTodos} />
        <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
      </main>

      <footer className="app-footer">
        <p>
          Creada por <a href="https://github.com/Dabji">Juan Ordoñez</a> como
          prueba técnica para APROS.
        </p>
      </footer>
    </div>
  );
}
