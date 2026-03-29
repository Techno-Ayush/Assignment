export function UsersPanel({ user, users }) {
  if (!user || user.role !== "admin") {
    return null;
  }

  return (
    <article className="panel">
      <div className="panel-header">
        <h2>All Users</h2>
      </div>

      <div className="user-list">
        {users.map((member) => (
          <div className="user-card" key={member.id}>
            <strong>{member.name}</strong>
            <span>{member.email}</span>
            <span>{member.role}</span>
          </div>
        ))}
      </div>
    </article>
  );
}
