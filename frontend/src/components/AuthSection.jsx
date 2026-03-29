export function AuthSection({
  mode,
  authForm,
  loading,
  rememberDetails,
  setMode,
  setAuthForm,
  setRememberDetails,
  handleAuthSubmit,
}) {
  return (
    <section className="panel auth-panel">
      <div className="panel-header">
        <h2>{mode === "register" ? "Register" : "Login"}</h2>
        <button className="ghost-button" type="button" onClick={() => setMode(mode === "register" ? "login" : "register")}>
          {mode === "register" ? "Go to login" : "Go to register"}
        </button>
      </div>

      <form className="stack-form" onSubmit={handleAuthSubmit}>
        {mode === "register" ? (
          <label>
            <span>Name</span>
            <input
              value={authForm.name}
              onChange={(event) => setAuthForm({ ...authForm, name: event.target.value })}
              placeholder="Enter your name"
              required
            />
          </label>
        ) : null}

        <label>
          <span>Email</span>
          <input
            type="email"
            value={authForm.email}
            onChange={(event) => setAuthForm({ ...authForm, email: event.target.value })}
            placeholder="you@example.com"
            required
          />
        </label>

        <label>
          <span>Password</span>
          <input
            type="password"
            value={authForm.password}
            onChange={(event) => setAuthForm({ ...authForm, password: event.target.value })}
            placeholder="StrongPass1"
            required
          />
        </label>

        {mode === "register" ? (
          <label>
            <span>Role</span>
            <select value={authForm.role} onChange={(event) => setAuthForm({ ...authForm, role: event.target.value })}>
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </label>
        ) : null}

        <label className="remember-row">
          <input type="checkbox" checked={rememberDetails} onChange={(event) => setRememberDetails(event.target.checked)} />
          <span>Remember name and email</span>
        </label>

        <button className="primary-button" disabled={loading} type="submit">
          {loading ? "Please wait..." : mode === "register" ? "Register" : "Login"}
        </button>
      </form>
    </section>
  );
}
