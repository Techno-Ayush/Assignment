export function TaskForm({
  user,
  taskForm,
  loading,
  editingTaskId,
  setTaskForm,
  setEditingTaskId,
  handleTaskSubmit,
  clearTaskForm,
  handleLogout,
}) {
  return (
    <article className="panel">
      <div className="panel-header">
        <div>
          <h2>{user.role === "admin" ? "Admin Dashboard" : "User Dashboard"}</h2>
          <p className="simple-text">
            Logged in as {user.name} ({user.role})
          </p>
        </div>
        <button className="ghost-button" type="button" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <form className="stack-form" onSubmit={handleTaskSubmit}>
        <label>
          <span>Title</span>
          <input
            value={taskForm.title}
            onChange={(event) => setTaskForm({ ...taskForm, title: event.target.value })}
            placeholder="Enter task title"
            required
          />
        </label>

        <label>
          <span>Description</span>
          <textarea
            value={taskForm.description}
            onChange={(event) => setTaskForm({ ...taskForm, description: event.target.value })}
            placeholder="Enter task description"
            rows={4}
          />
        </label>

        <div className="split-grid">
          <label>
            <span>Status</span>
            <select value={taskForm.status} onChange={(event) => setTaskForm({ ...taskForm, status: event.target.value })}>
              <option value="todo">Todo</option>
              <option value="in_progress">In Progress</option>
              <option value="done">Done</option>
            </select>
          </label>

          <label>
            <span>Priority</span>
            <select value={taskForm.priority} onChange={(event) => setTaskForm({ ...taskForm, priority: event.target.value })}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </label>
        </div>

        <label>
          <span>Due Date</span>
          <input type="date" value={taskForm.dueDate} onChange={(event) => setTaskForm({ ...taskForm, dueDate: event.target.value })} />
        </label>

        <div className="action-row">
          <button className="primary-button" disabled={loading} type="submit">
            {editingTaskId ? "Update task" : "Create task"}
          </button>
          {editingTaskId ? (
            <button
              className="ghost-button"
              type="button"
              onClick={() => {
                setEditingTaskId(null);
                clearTaskForm();
              }}
            >
              Cancel edit
            </button>
          ) : null}
        </div>
      </form>
    </article>
  );
}
