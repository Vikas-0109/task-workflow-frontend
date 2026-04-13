import { useState } from "react";
import api from "../api";
import { useToast, Toast } from "./Toast";

function TaskForm() {
  const [title, setTitle]             = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority]       = useState("MEDIUM");
  const [loading, setLoading]         = useState(false);
  const { toast, showToast } = useToast();

  const createTask = () => {
    if (!title.trim()) {
      showToast("Task title is required", "error");
      return;
    }
    setLoading(true);
    api.post("/tasks", { title, description,priority})
      .then(() => {
        showToast("Task created successfully!");
        setTitle(""); setDescription(""); setPriority("MEDIUM");
      })
      .catch(() => showToast("Failed to create task", "error"))
      .finally(() => setLoading(false));
  };

  return (
    <>
      <div className="card" style={{ animationDelay: "0.07s" }}>
        <div className="card-header">
          <div className="card-icon icon-green">📋</div>
          <span className="card-title">Create Task</span>
        </div>

        <div className="field">
          <label>Task Title</label>
          <input
            type="text"
            placeholder="e.g. Work on APIs"
            value={title}
            onChange={e => setTitle(e.target.value)}
          />
        </div>

        <div className="field">
          <label>Description</label>
          <textarea
            placeholder="Describe the task..."
            value={description}
            onChange={e => setDescription(e.target.value)}
          />
        </div>

        <div className="field">
          <label>Priority</label>
          <select value={priority} onChange={e => setPriority(e.target.value)}>
            <option value="HIGH">High</option>
            <option value="MEDIUM">Medium</option>
            <option value="LOW">Low</option>
          </select>
        </div>

        <button
          className="btn btn-green"
          onClick={createTask}
          disabled={loading}
        >
          {loading ? "Creating…" : "Create Task"}
        </button>
      </div>

      <Toast toast={toast} />
    </>
  );
}

export default TaskForm;
