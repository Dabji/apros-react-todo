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
        <a className="brand" href="#" aria-label="APROS — inicio">
          <svg
            className="brand__logo"
            viewBox="0 0 48 48"
            role="img"
            aria-hidden="true"
            focusable="false"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="aprosGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#00ceff" />
                <stop offset="1" stopColor="#15f2c6" />
              </linearGradient>
            </defs>
            <rect x="2" y="2" width="44" height="44" rx="12" fill="#070926" />
            <path
              d="M24 12 L34 36 H28.6 L24 23.5 L19.4 36 H14 Z"
              fill="url(#aprosGrad)"
            />
          </svg>
          <span className="brand__name">APR<span>OS</span></span>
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
        <p>Demo de prueba técnica · React 19 + Vite · Identidad APROS</p>
      </footer>
    </div>
  );
}
