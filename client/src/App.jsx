import { useState, useEffect, useRef } from "react";
import "./App.css";

const API_URL = "/api/todos";

function App() {
  const [todos, setTodos] = useState([]);
  const [newTitle, setNewTitle] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState("all"); // all | active | completed
  const inputRef = useRef(null);
  const editRef = useRef(null);

  // Fetch todos on mount
  useEffect(() => {
    fetchTodos();
  }, []);

  // Focus edit input when editing
  useEffect(() => {
    if (editingId && editRef.current) {
      editRef.current.focus();
      editRef.current.select();
    }
  }, [editingId]);

  async function fetchTodos() {
    try {
      setLoading(true);
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error("Failed to fetch todos");
      const data = await res.json();
      setTodos(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function addTodo(e) {
    e.preventDefault();
    const title = newTitle.trim();
    if (!title) return;

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title }),
      });
      if (!res.ok) throw new Error("Failed to add todo");
      const todo = await res.json();
      setTodos((prev) => [todo, ...prev]);
      setNewTitle("");
      inputRef.current?.focus();
    } catch (err) {
      setError(err.message);
    }
  }

  async function toggleTodo(id, completed) {
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: !completed }),
      });
      if (!res.ok) throw new Error("Failed to update todo");
      const updated = await res.json();
      setTodos((prev) => prev.map((t) => (t._id === id ? updated : t)));
    } catch (err) {
      setError(err.message);
    }
  }

  async function deleteTodo(id) {
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete todo");
      setTodos((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  async function saveEdit(id) {
    const title = editTitle.trim();
    if (!title) return;

    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title }),
      });
      if (!res.ok) throw new Error("Failed to update todo");
      const updated = await res.json();
      setTodos((prev) => prev.map((t) => (t._id === id ? updated : t)));
      setEditingId(null);
      setEditTitle("");
    } catch (err) {
      setError(err.message);
    }
  }

  function startEdit(todo) {
    setEditingId(todo._id);
    setEditTitle(todo.title);
  }

  function cancelEdit() {
    setEditingId(null);
    setEditTitle("");
  }

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  const activeCount = todos.filter((t) => !t.completed).length;
  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <div className="app">
      <header className="header">
        <div className="header-decoration" />
        <h1 className="title">
          <span className="title-accent">todo</span>list
        </h1>
        <p className="subtitle">
          {activeCount} remaining · {completedCount} done
        </p>
      </header>

      <main className="main">
        {/* Add Todo Form */}
        <form className="add-form" onSubmit={addTodo}>
          <input
            ref={inputRef}
            type="text"
            className="add-input"
            placeholder="What needs to be done?"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            maxLength={200}
          />
          <button type="submit" className="add-btn" disabled={!newTitle.trim()}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d="M10 4v12M4 10h12"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </form>

        {/* Filters */}
        <div className="filters">
          {["all", "active", "completed"].map((f) => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? "active" : ""}`}
              onClick={() => setFilter(f)}
            >
              {f === "all" ? "All" : f === "active" ? "Active" : "Done"}
            </button>
          ))}
        </div>

        {/* Error */}
        {error && (
          <div className="error">
            <span>⚠ {error}</span>
            <button onClick={() => setError(null)} className="error-close">
              ×
            </button>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="loading">
            <div className="spinner" />
            <span>Loading todos...</span>
          </div>
        )}

        {/* Todo List */}
        {!loading && (
          <ul className="todo-list">
            {filteredTodos.length === 0 && (
              <li className="empty">
                {filter === "all"
                  ? "No todos yet. Add one above!"
                  : filter === "active"
                    ? "All caught up! 🎉"
                    : "Nothing completed yet."}
              </li>
            )}

            {filteredTodos.map((todo) => (
              <li
                key={todo._id}
                className={`todo-item ${todo.completed ? "completed" : ""} ${
                  editingId === todo._id ? "editing" : ""
                }`}
              >
                {editingId === todo._id ? (
                  <div className="edit-row">
                    <input
                      ref={editRef}
                      type="text"
                      className="edit-input"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") saveEdit(todo._id);
                        if (e.key === "Escape") cancelEdit();
                      }}
                      maxLength={200}
                    />
                    <button
                      className="save-btn"
                      onClick={() => saveEdit(todo._id)}
                      disabled={!editTitle.trim()}
                    >
                      ✓
                    </button>
                    <button className="cancel-btn" onClick={cancelEdit}>
                      ✕
                    </button>
                  </div>
                ) : (
                  <>
                    <button
                      className="checkbox"
                      onClick={() => toggleTodo(todo._id, todo.completed)}
                      aria-label={
                        todo.completed
                          ? "Mark as incomplete"
                          : "Mark as complete"
                      }
                    >
                      {todo.completed && (
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 14 14"
                          fill="none"
                        >
                          <path
                            d="M2 7l3.5 3.5L12 4"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                    </button>

                    <span
                      className="todo-title"
                      onDoubleClick={() => startEdit(todo)}
                    >
                      {todo.title}
                    </span>

                    <div className="todo-actions">
                      <button
                        className="action-btn edit"
                        onClick={() => startEdit(todo)}
                        aria-label="Edit"
                        title="Edit"
                      >
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 14 14"
                          fill="none"
                        >
                          <path
                            d="M10 1.5l2.5 2.5M1.5 12.5l1-4L10 1l2.5 2.5-7.5 7.5-4 1z"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>
                      <button
                        className="action-btn delete"
                        onClick={() => deleteTodo(todo._id)}
                        aria-label="Delete"
                        title="Delete"
                      >
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 14 14"
                          fill="none"
                        >
                          <path
                            d="M2 3.5h10M5 3.5V2a1 1 0 011-1h2a1 1 0 011 1v1.5M11 3.5V12a1 1 0 01-1 1H4a1 1 0 01-1-1V3.5"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>
                    </div>
                  </>
                )}
              </li>
            ))}
          </ul>
        )}
      </main>

      <footer className="footer">
        <p>
          Double-click a todo to edit · Built with{" "}
          <span className="footer-accent">MERN</span> stack
        </p>
      </footer>
    </div>
  );
}

export default App;
