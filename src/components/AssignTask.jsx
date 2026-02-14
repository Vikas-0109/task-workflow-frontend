import { useEffect, useState } from "react";
import api from "../api";

function AssignTask() {
  const [users, setUsers] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [selectedUser, setSelectedUser] = useState("");
  const [selectedTask, setSelectedTask] = useState("");

  // Load users & tasks when component loads
  useEffect(() => {
    api.get("/users").then(res => setUsers(res.data));
    api.get("/tasks").then(res => setTasks(res.data));
  }, []);

  const assignTask = () => {
    if (!selectedUser || !selectedTask) {
      alert("Please select both user and task");
      return;
    }

    api.put(`/tasks/${selectedTask}/assign/${selectedUser}`)
      .then(() => {
        alert("Task assigned successfully");
        setSelectedUser("");
        setSelectedTask("");
      });
  };

  return (
    <div className="card shadow-lg">
      <div className="card-body">
        <h5 className="card-title mb-4">Assign Task</h5>

        {/* Task Dropdown */}
        <select
          className="form-select mb-3"
          value={selectedTask}
          onChange={e => setSelectedTask(e.target.value)}
        >
          <option value="">Select Task</option>
          {tasks.map(task => (
            <option key={task.id} value={task.id}>
              {task.title}
            </option>
          ))}
        </select>

        {/* User Dropdown */}
        <select
          className="form-select mb-4"
          value={selectedUser}
          onChange={e => setSelectedUser(e.target.value)}
        >
          <option value="">Select User</option>
          {users.map(user => (
            <option key={user.id} value={user.id}>
              {user.name} ({user.role})
            </option>
          ))}
        </select>

        <button className="btn btn-warning w-100" onClick={assignTask}>
          Assign Task
        </button>
      </div>
    </div>
  );
}

export default AssignTask;
