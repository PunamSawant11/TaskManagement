import TaskCard from './TaskCard'

function TaskList({ tasks, onEdit, onDelete }) {
  if (!tasks.length) {
    return (
      <section className="panel task-list-panel empty-state">
        <h2>No tasks match this filter.</h2>
        <p>Try another status or add a new task to get started.</p>
      </section>
    )
  }

  return (
    <section className="panel task-list-panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Task List</p>
          <h2>Current Tasks</h2>
        </div>
      </div>

      <div className="task-list">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} onEdit={onEdit} onDelete={onDelete} />
        ))}
      </div>
    </section>
  )
}

export default TaskList
