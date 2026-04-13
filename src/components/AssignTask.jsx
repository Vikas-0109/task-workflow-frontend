import { useEffect, useState } from "react";
import api from "../api";
import { useToast, Toast } from "./Toast";

function AssignTask() {
  const [users, setUsers]               = useState([]);
  const [tasks, setTasks]               = useState([]);
  const [selectedUser, setSelectedUser] = useState("");
  const [selectedTask, setSelectedTask] = useState("");
  const [loading, setLoading]           = useState(false);
  const { toast, showToast } = useToast();

  useEffect(() => {
    api.get("/users").then(res => setUsers(res.data));
    api.get("/tasks").then(res => setTasks(res.data.content || []));
  }, []);
  const assignTask = () => {
    if (!selectedUser || !selectedTask) {
      showToast("Select both a task and a user", "error");
      return;
    }
    setLoading(true);
    api.put(`/tasks/${selectedTask}/assign/${selectedUser}`)
      .then(() => {
        showToast("Task assigned successfully!");
        setSelectedUser(""); setSelectedTask("");
      })
      .catch(() => showToast("Failed to assign task", "error"))
      .finally(() => setLoading(false));
  };

  return (
    <>
      <div className="card" style={{ animationDelay: "0.14s" }}>
        <div className="card-header">
          <div className="card-icon icon-amber">🔗</div>
          <span className="card-title">Assign Task</span>
        </div>

        <div className="field">
          <label>Select Task</label>
          <select value={selectedTask} onChange={e => setSelectedTask(e.target.value)}>
            <option value="">Choose a task…</option>
            {(tasks || []).map(task => (
              <option key={task.id} value={task.id}>{task.title}</option>
            ))}
          </select>
        </div>

        <div className="field">
          <label>Assign To</label>
          <select value={selectedUser} onChange={e => setSelectedUser(e.target.value)}>
            <option value="">Choose a user…</option>
            {users.map(user => (
              <option key={user.id} value={user.id}>
                {user.name} ({user.role})
              </option>
            ))}
          </select>
        </div>

        {/* spacer to match card heights */}
        <div className="field">
          <label>Due Date (optional)</label>
          <input type="date" />
        </div>

        <button
          className="btn btn-amber"
          onClick={assignTask}
          disabled={loading}
        >
          {loading ? "Assigning…" : "Assign Task"}
        </button>
      </div>

      <Toast toast={toast} />
    </>
  );
}

export default AssignTask;
