import { useEffect, useState } from "react";
import api from "./services/api";
import TaskForm from "./components/TaskForm";
import TaskItem from "./components/TaskItem";

// Get a readable message from an Axios error
const getErrorMessage = (error) =>
  error.response?.data?.message || "Something went wrong. Is the server running?";

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all"); // all | pending | completed
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null); // { type: "success" | "error", text }

  const showMessage = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 3000);
  };

  // GET all tasks when the page loads
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await api.get("/tasks");
        setTasks(res.data);
      } catch (error) {
        showMessage("error", getErrorMessage(error));
      } finally {
        setLoading(false);
      }
    };
    fetchTasks();
  }, []);

  // POST - create a task
  const addTask = async (title) => {
    try {
      const res = await api.post("/tasks", { title });
      setTasks((prev) => [res.data, ...prev]);
      showMessage("success", "Task added successfully");
      return true;
    } catch (error) {
      showMessage("error", getErrorMessage(error));
      return false;
    }
  };

  // PUT - edit the title
  const updateTask = async (id, title) => {
    try {
      const res = await api.put(`/tasks/${id}`, { title });
      setTasks((prev) => prev.map((t) => (t._id === id ? res.data : t)));
      showMessage("success", "Task updated successfully");
      return true;
    } catch (error) {
      showMessage("error", getErrorMessage(error));
      return false;
    }
  };

  // PUT - toggle completed
  const toggleTask = async (task) => {
    try {
      const res = await api.put(`/tasks/${task._id}`, {
        completed: !task.completed,
      });
      setTasks((prev) => prev.map((t) => (t._id === task._id ? res.data : t)));
    } catch (error) {
      showMessage("error", getErrorMessage(error));
    }
  };

  // DELETE - remove a task
  const deleteTask = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      setTasks((prev) => prev.filter((t) => t._id !== id));
      showMessage("success", "Task deleted successfully");
    } catch (error) {
      showMessage("error", getErrorMessage(error));
    }
  };

  const completedCount = tasks.filter((t) => t.completed).length;
  const pendingCount = tasks.length - completedCount;

  const visibleTasks = tasks.filter((t) => {
    if (filter === "completed") return t.completed;
    if (filter === "pending") return !t.completed;
    return true;
  });

  return (
    <div className="container">
      <h1>My To-Do List</h1>

      {message && <div className={`message ${message.type}`}>{message.text}</div>}

      <TaskForm onAdd={addTask} />

      <div className="filters">
        <button
          className={filter === "all" ? "active" : ""}
          onClick={() => setFilter("all")}
        >
          All ({tasks.length})
        </button>
        <button
          className={filter === "pending" ? "active" : ""}
          onClick={() => setFilter("pending")}
        >
          Pending ({pendingCount})
        </button>
        <button
          className={filter === "completed" ? "active" : ""}
          onClick={() => setFilter("completed")}
        >
          Completed ({completedCount})
        </button>
      </div>

      {loading ? (
        <p className="empty">Loading tasks...</p>
      ) : visibleTasks.length === 0 ? (
        <p className="empty">No tasks to show.</p>
      ) : (
        <ul className="task-list">
          {visibleTasks.map((task) => (
            <TaskItem
              key={task._id}
              task={task}
              onToggle={toggleTask}
              onUpdate={updateTask}
              onDelete={deleteTask}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
