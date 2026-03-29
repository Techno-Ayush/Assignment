import React from "react";
import ReactDOM from "react-dom/client";
import { useEffect, useState } from "react";
import { AuthSection } from "./components/AuthSection.jsx";
import { TaskForm } from "./components/TaskForm.jsx";
import { TaskList } from "./components/TaskList.jsx";
import { ToastMessage } from "./components/ToastMessage.jsx";
import { UsersPanel } from "./components/UsersPanel.jsx";
import "./styles.css";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:4000/api/v1";

const emptyTaskForm = {
  title: "",
  description: "",
  status: "todo",
  priority: "medium",
  dueDate: "",
};

function getSavedUser() {
  const raw = localStorage.getItem("assignment-user");
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function getSavedAuthDetails() {
  const raw = localStorage.getItem("assignment-auth-details");
  if (!raw) {
    return {
      name: "",
      email: "",
      role: "user",
      remember: false,
    };
  }

  try {
    return JSON.parse(raw);
  } catch {
    return {
      name: "",
      email: "",
      role: "user",
      remember: false,
    };
  }
}

function App() {
  const savedDetails = getSavedAuthDetails();

  const [user, setUser] = useState(getSavedUser());
  const [mode, setMode] = useState("register");
  const [authForm, setAuthForm] = useState({
    name: savedDetails.name || "",
    email: savedDetails.email || "",
    password: "",
    role: savedDetails.role || "user",
  });
  const [rememberDetails, setRememberDetails] = useState(savedDetails.remember || false);
  const [taskForm, setTaskForm] = useState(emptyTaskForm);
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!message) {
      return;
    }

    const timer = setTimeout(() => {
      setMessage("");
    }, 2500);

    return () => clearTimeout(timer);
  }, [message]);

  useEffect(() => {
    if (!error) {
      return;
    }

    const timer = setTimeout(() => {
      setError("");
    }, 3000);

    return () => clearTimeout(timer);
  }, [error]);

  useEffect(() => {
    if (!user) {
      return;
    }

    loadTasks();

    if (user.role === "admin") {
      loadUsers();
    } else {
      setUsers([]);
    }
  }, [user]);

  async function apiRequest(path, options = {}) {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      credentials: "include",
      ...options,
    });

    const payload = await response.json();

    if (!response.ok || !payload.success) {
      throw new Error(payload.message || "Something went wrong");
    }

    return payload;
  }

  async function loadTasks() {
    try {
      const payload = await apiRequest("/tasks", {
        headers: {
          "Content-Type": "application/json",
        },
      });

      setTasks(payload.data || []);
    } catch (err) {
      setError(err.message || "Unable to load tasks");
    }
  }

  async function loadUsers() {
    try {
      const payload = await apiRequest("/users", {
        headers: {
          "Content-Type": "application/json",
        },
      });

      setUsers(payload.data || []);
    } catch (err) {
      setError(err.message || "Unable to load users");
    }
  }

  function saveUserSession(nextUser) {
    localStorage.setItem("assignment-user", JSON.stringify(nextUser));
    setUser(nextUser);
  }

  function saveRememberedDetails() {
    if (rememberDetails) {
      localStorage.setItem(
        "assignment-auth-details",
        JSON.stringify({
          name: authForm.name,
          email: authForm.email,
          role: authForm.role,
          remember: true,
        }),
      );
    } else {
      localStorage.removeItem("assignment-auth-details");
    }
  }

  function clearTaskForm() {
    setTaskForm({
      title: "",
      description: "",
      status: "todo",
      priority: "medium",
      dueDate: "",
    });
  }

  function handleLogout() {
    localStorage.removeItem("assignment-user");
    setUser(null);
    setTasks([]);
    setUsers([]);
    setEditingTaskId(null);
    clearTaskForm();
    setMessage("Logged out successfully");
  }

  async function handleAuthSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      let requestBody = {
        email: authForm.email,
        password: authForm.password,
      };

      let endpoint = "/auth/login";

      if (mode === "register") {
        endpoint = "/auth/register";
        requestBody = {
          name: authForm.name,
          email: authForm.email,
          password: authForm.password,
          role: authForm.role,
        };
      }

      const payload = await apiRequest(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      });

      if (!payload.data || !payload.data.user) {
        throw new Error("User data not found");
      }

      saveRememberedDetails();
      saveUserSession(payload.data.user);
      setMessage(payload.message || "Done");
      setAuthForm({
        name: rememberDetails ? authForm.name : "",
        email: rememberDetails ? authForm.email : "",
        password: "",
        role: rememberDetails ? authForm.role : "user",
      });
    } catch (err) {
      setError(err.message || "Unable to continue");
    } finally {
      setLoading(false);
    }
  }

  async function handleTaskSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      let endpoint = "/tasks";
      let method = "POST";

      if (editingTaskId) {
        endpoint = `/tasks/${editingTaskId}`;
        method = "PATCH";
      }

      const payload = await apiRequest(endpoint, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(taskForm),
      });

      setMessage(payload.message || "Task saved");
      setEditingTaskId(null);
      clearTaskForm();
      await loadTasks();
    } catch (err) {
      setError(err.message || "Unable to save task");
    } finally {
      setLoading(false);
    }
  }

  async function handleDeleteTask(taskId) {
    setLoading(true);
    setError("");

    try {
      const payload = await apiRequest(`/tasks/${taskId}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      });

      setMessage(payload.message || "Task deleted");

      if (editingTaskId === taskId) {
        setEditingTaskId(null);
        clearTaskForm();
      }

      await loadTasks();
    } catch (err) {
      setError(err.message || "Unable to delete task");
    } finally {
      setLoading(false);
    }
  }

  function startEditTask(task) {
    setEditingTaskId(task.id);
    setTaskForm({
      title: task.title,
      description: task.description,
      status: task.status,
      priority: task.priority,
      dueDate: task.dueDate || "",
    });
  }

  return (
    <main className="page-shell">
      <section className="panel">
        <h1 className="main-heading">Task Manager</h1>
      </section>

      <ToastMessage message={message} type="success" />
      <ToastMessage message={error} type="error" />

      {!user ? (
        <AuthSection
          mode={mode}
          authForm={authForm}
          loading={loading}
          rememberDetails={rememberDetails}
          setMode={setMode}
          setAuthForm={setAuthForm}
          setRememberDetails={setRememberDetails}
          handleAuthSubmit={handleAuthSubmit}
        />
      ) : (
        <section className="dashboard-grid">
          <TaskForm
            user={user}
            taskForm={taskForm}
            loading={loading}
            editingTaskId={editingTaskId}
            setTaskForm={setTaskForm}
            setEditingTaskId={setEditingTaskId}
            handleTaskSubmit={handleTaskSubmit}
            clearTaskForm={clearTaskForm}
            handleLogout={handleLogout}
          />

          <TaskList tasks={tasks} user={user} startEditTask={startEditTask} handleDeleteTask={handleDeleteTask} />

          <UsersPanel user={user} users={users} />
        </section>
      )}
    </main>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
