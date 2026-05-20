import { FILTER_OPTIONS } from '../constants/taskStatus'

function FilterBar({ activeFilter, onFilterChange, taskCount }) {
  return (
    <section className="panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Filter Tasks</p>
          <h2>Task Visibility</h2>
        </div>
        <span className="task-count">{taskCount} shown</span>
      </div>

      <div className="filter-bar" role="tablist" aria-label="Task filters">
        {FILTER_OPTIONS.map((option) => (
          <button
            key={option}
            type="button"
            className={activeFilter === option ? 'filter-pill active' : 'filter-pill'}
            onClick={() => onFilterChange(option)}
          >
            {option}
          </button>
        ))}
      </div>
    </section>
  )
}

export default FilterBar
