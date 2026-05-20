function formatDueDate(dateValue) {
  return new Date(dateValue).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

function TaskCard({ task, onEdit, onDelete }) {
  return (
    <article className="task-card">
      <div className="task-card-header">
        <div>
          <h3>{task.title}</h3>
          <p>{task.description}</p>
        </div>
        <span className={`status-badge status-${task.status.toLowerCase().replace(/\s+/g, '-')}`}>
          {task.status}
        </span>
      </div>

      <div className="task-meta">
        <span>Due: {formatDueDate(task.dueDate)}</span>
      </div>

      <div className="task-actions">
        <button type="button" className="secondary-button" onClick={() => onEdit(task)}>
          Edit
        </button>
        <button type="button" className="danger-button" onClick={() => onDelete(task.id)}>
          Delete
        </button>
      </div>
    </article>
  )
}

export default TaskCard
