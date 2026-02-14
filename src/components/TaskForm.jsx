import { useState } from "react";
import api from "../api";

function TaskForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const createTask = () => {
    api.post("/tasks", { title, description })
      .then(() => {
        alert("Task created successfully");
        setTitle("");
        setDescription("");
      });
  };

  return (
    <div className="card shadow-lg">
      <div className="card-body">
        <h5 className="card-title mb-4">Create Task</h5>

        <input
          className="form-control mb-3"
          placeholder="Task title"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />

        <textarea
          className="form-control mb-4"
          placeholder="Task description"
          rows="3"
          value={description}
          onChange={e => setDescription(e.target.value)}
        />

        <button className="btn btn-success w-100">
          Create Task
        </button>
      </div>
    </div>
  );
}

export default TaskForm;
