import { useEffect, useState } from "react";
import api from "../api";

function TaskList() {
  const [tasks, setTasks] = useState([]);

  const [page, setPage] = useState(0);
  const [size] = useState(5);

  const [sortBy, setSortBy] = useState("createdAt");
  const [direction, setDirection] = useState("desc");

  const fetchTasks = () => {
  api.get("/tasks", {
    params: {
      page,
      size,
      sortBy,
      direction
    }
  })
  .then(res => {
    console.log("Full response:", res.data);
    console.log("Tasks content:", res.data.content);
    setTasks(res.data.content || []);
  })
  .catch(err => {
    console.error("Error fetching tasks:", err);
  });
};


  useEffect(() => {
    fetchTasks();
  }, [page, sortBy, direction]);

  return (
    <div className="card shadow-lg mt-4">
      <div className="card-body">
        <h5 className="card-title mb-3">Tasks</h5>

        {/* SORT CONTROLS */}
        <div className="row mb-3">
          <div className="col">
            <select
              className="form-select"
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
            >
              <option value="createdAt">Created Date</option>
              <option value="title">Title</option>
              <option value="status">Status</option>
            </select>
          </div>

          <div className="col">
            <select
              className="form-select"
              value={direction}
              onChange={e => setDirection(e.target.value)}
            >
              <option value="desc">Descending</option>
              <option value="asc">Ascending</option>
            </select>
          </div>
        </div>

        {/* TASK LIST */}
        <ul className="list-group">
          {tasks.map(task => (
            <li key={task.id} className="list-group-item">
              <strong>{task.title}</strong>
              <div>{task.description}</div>
              <small className="text-muted">
                Status: {task.status}
              </small>
            </li>
          ))}
        </ul>

        {/* PAGINATION */}
        <div className="d-flex justify-content-between mt-3">
          <button
            className="btn btn-outline-secondary"
            disabled={page === 0}
            onClick={() => setPage(page - 1)}
          >
            Prev
          </button>

          <button
            className="btn btn-outline-secondary"
            onClick={() => setPage(page + 1)}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

export default TaskList;
