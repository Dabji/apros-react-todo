/**
 * Panel de métricas: total de tareas y completadas, con barra de progreso.
 *
 * Usa el elemento semántico `<progress>` (accesible de fábrica) y, encima,
 * una barra decorativa con degradado de marca y transición fluida.
 */
export default function TodoStats({ total, completed }) {
  const porcentaje = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <section className="todo-stats" aria-label="Métricas de tareas">
      <div className="todo-stats__numbers">
        <span className="todo-stats__count">
          <strong>{completed}</strong> / {total}
        </span>
        <span className="todo-stats__label">completadas</span>
        <span className="todo-stats__pct">{porcentaje}%</span>
      </div>

      {/* Barra semántica accesible (lectores de pantalla) */}
      <progress
        className="sr-only"
        value={completed}
        max={total || 1}
        aria-label={`${completed} de ${total} tareas completadas`}
      />

      {/* Barra visual con relleno fluido */}
      <div
        className="progress-track"
        role="presentation"
      >
        <div
          className="progress-fill"
          style={{ width: `${porcentaje}%` }}
        />
      </div>
    </section>
  );
}
