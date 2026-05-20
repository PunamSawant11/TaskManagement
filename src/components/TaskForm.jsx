import { useState } from 'react'
import { TASK_STATUS, TASK_STATUS_OPTIONS } from '../constants/taskStatus'

const EMPTY_FORM = {
  title: '',
  description: '',
  status: TASK_STATUS.PENDING,
  dueDate: '',
}

function getInitialFormValues(taskToEdit) {
  if (!taskToEdit) {
    return EMPTY_FORM
  }

  return {
    title: taskToEdit.title,
    description: taskToEdit.description,
    status: taskToEdit.status,
    dueDate: taskToEdit.dueDate,
  }
}

function TaskForm({ taskToEdit, onSave, onCancel }) {
  const [formValues, setFormValues] = useState(() => getInitialFormValues(taskToEdit))
  const [errors, setErrors] = useState({})
  const heading = taskToEdit ? 'Edit existing task' : 'Create a new task'

  function handleChange(event) {
    const { name, value } = event.target

    setFormValues((currentValues) => ({
      ...currentValues,
      [name]: value,
    }))

    setErrors((currentErrors) => ({
      ...currentErrors,
      [name]: '',
    }))
  }

  function validateForm() {
    const nextErrors = {}

    if (!formValues.title.trim()) {
      nextErrors.title = 'Title is required.'
    }

    if (!formValues.dueDate) {
      nextErrors.dueDate = 'Due date is required.'
    }

    setErrors(nextErrors)

    return Object.keys(nextErrors).length === 0
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (!validateForm()) {
      return
    }

    onSave({
      ...taskToEdit,
      ...formValues,
      title: formValues.title.trim(),
      description: formValues.description.trim(),
    })

    if (!taskToEdit) {
      setFormValues(EMPTY_FORM)
    }
  }

  return (
    <section className="panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">{taskToEdit ? 'Update Task' : 'Add Task'}</p>
          <h2>{heading}</h2>
        </div>
      </div>

      <form className="task-form" onSubmit={handleSubmit}>
        <label className="field">
          <span>Title</span>
          <input
            type="text"
            name="title"
            value={formValues.title}
            onChange={handleChange}
            placeholder="Prepare sprint planning notes"
          />
          {errors.title ? <small className="field-error">{errors.title}</small> : null}
        </label>

        <label className="field">
          <span>Description</span>
          <textarea
            name="description"
            rows="4"
            value={formValues.description}
            onChange={handleChange}
            placeholder="Capture the work details, owner notes, or blockers."
          />
        </label>

        <div className="form-grid">
          <label className="field">
            <span>Status</span>
            <select name="status" value={formValues.status} onChange={handleChange}>
              {TASK_STATUS_OPTIONS.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </label>

          <label className="field">
            <span>Due Date</span>
            <input
              type="date"
              name="dueDate"
              value={formValues.dueDate}
              onChange={handleChange}
            />
            {errors.dueDate ? <small className="field-error">{errors.dueDate}</small> : null}
          </label>
        </div>

        <div className="form-actions">
          <button type="submit" className="primary-button">
            {taskToEdit ? 'Save Changes' : 'Add Task'}
          </button>

          {taskToEdit ? (
            <button type="button" className="secondary-button" onClick={onCancel}>
              Cancel Edit
            </button>
          ) : null}
        </div>
      </form>
    </section>
  )
}

export default TaskForm
