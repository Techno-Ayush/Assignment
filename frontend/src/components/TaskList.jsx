function formatDueDate(value) {
  if (!value) {
    return "Not set";
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleDateString("en-CA");
}

export function TaskList({ tasks, user, startEditTask, handleDeleteTask }) {
  return (
    <article className="panel">
      <div className="panel-header">
        <div>
          <h2>{user.role === "admin" ? "All Tasks" : "My Tasks"}</h2>
          <p className="simple-text">{user.role === "admin" ? "Admin can view all tasks." : "User can view own tasks only."}</p>
        </div>
      </div>

      <div className="task-list">
        {tasks.length === 0 ? <p className="muted-text">No tasks yet. Create one to get started.</p> : null}

        {tasks.map((task) => (
          <div className="task-card" key={task.id}>
            <div className="task-card-top">
              <div>
                <h3>{task.title}</h3>
                <p>{task.description || "No description provided."}</p>
              </div>
              <span className={`badge badge-${task.status}`}>{task.status.replace("_", " ")}</span>
            </div>

            <div className="meta-row">
              <span>Priority: {task.priority}</span>
              <span>Due: {formatDueDate(task.dueDate)}</span>
            </div>

            <div className="action-row">
              <button className="ghost-button" type="button" onClick={() => startEditTask(task)}>
                Edit
              </button>
              <button className="danger-button" type="button" onClick={() => handleDeleteTask(task.id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}
