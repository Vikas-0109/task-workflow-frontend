import { useEffect, useState } from "react";
import api from "../api";

const STATUS_STYLES = {
  PENDING:     { bg: "rgba(245,158,11,0.15)",  color: "#f59e0b", label: "Pending" },
  IN_PROGRESS: { bg: "rgba(91,141,246,0.15)",  color: "#5b8df6", label: "In Progress" },
  COMPLETED:   { bg: "rgba(34,197,94,0.15)",   color: "#22c55e", label: "Done" },
};

const PRIORITY_COLOR = {
  HIGH:   "#5b8df6",
  MEDIUM: "#f59e0b",
  LOW:    "#636880",
};

function StatusPill({ status }) {
  const s = STATUS_STYLES[status] || { bg: "rgba(255,255,255,0.08)", color: "#636880", label: status };
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 5,
      background: s.bg, color: s.color,
      padding: "3px 10px", borderRadius: 20,
      fontSize: "0.72rem", fontWeight: 500,
    }}>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: s.color, display: "inline-block" }} />
      {s.label}
    </span>
  );
}

const s = {
  card: {
    background: "var(--surface)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius)",
    overflow: "hidden",
    animation: "fadeUp 0.4s ease 0.2s both",
  },
  header: {
    display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "20px 24px",
    borderBottom: "1px solid var(--border)",
  },
  title: {
    fontFamily: "'Syne', sans-serif",
    fontSize: "0.95rem", fontWeight: 700,
  },
  controls: { display: "flex", gap: 10 },
  ctrlSelect: {
    background: "var(--surface2)",
    border: "1px solid var(--border)",
    borderRadius: 8, color: "var(--text)",
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "0.8rem", padding: "7px 10px",
    outline: "none", cursor: "pointer",
  },
  table: { width: "100%", borderCollapse: "collapse" },
  th: {
    textAlign: "left", fontSize: "0.7rem", fontWeight: 500,
    color: "var(--muted)", textTransform: "uppercase",
    letterSpacing: "0.06em", padding: "12px 24px",
    borderBottom: "1px solid var(--border)",
  },
  td: { padding: "14px 24px", fontSize: "0.85rem", borderBottom: "1px solid var(--border)" },
  taskTitle: { fontWeight: 500 },
  taskDesc:  { fontSize: "0.75rem", color: "var(--muted)", marginTop: 2 },
  emptyState: { textAlign: "center", padding: "48px 24px", color: "var(--muted)", fontSize: "0.85rem" },
  pagination: {
    display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "14px 24px", borderTop: "1px solid var(--border)",
  },
  pageInfo: { fontSize: "0.78rem", color: "var(--muted)" },
  pageBtns: { display: "flex", gap: 8 },
  pageBtn: {
    background: "var(--surface2)", border: "1px solid var(--border)",
    color: "var(--text)", fontFamily: "'DM Sans', sans-serif",
    fontSize: "0.8rem", padding: "6px 14px", borderRadius: 6,
    cursor: "pointer", transition: "background 0.15s",
  },
};

function TaskList() {
  const [tasks, setTasks]         = useState([]);
  const [page, setPage]           = useState(0);
  const [size]                    = useState(5);
  const [sortBy, setSortBy]       = useState("createdAt");
  const [direction, setDirection] = useState("desc");
  const [hasNext, setHasNext]     = useState(false);

  const fetchTasks = () => {
    api.get("/tasks", { params: { page, size, sortBy, direction } })
      .then(res => {
        setTasks(res.data.content || []);
        // if backend returns totalPages or last flag, use it
        const data = res.data;
        setHasNext(data.last === false || (data.content && data.content.length === size));
      })
      .catch(err => console.error("Error fetching tasks:", err));
  };

  useEffect(() => { fetchTasks(); }, [page, sortBy, direction]);

  return (
    <div style={s.card}>
      <div style={s.header}>
        <span style={s.title}>All Tasks</span>
        <div style={s.controls}>
          <select style={s.ctrlSelect} value={sortBy} onChange={e => { setSortBy(e.target.value); setPage(0); }}>
            <option value="createdAt">Sort: Created</option>
            <option value="title">Sort: Title</option>
            <option value="status">Sort: Status</option>
          </select>
          <select style={s.ctrlSelect} value={direction} onChange={e => { setDirection(e.target.value); setPage(0); }}>
            <option value="desc">Descending</option>
            <option value="asc">Ascending</option>
          </select>
        </div>
      </div>

      <table style={s.table}>
        <thead>
          <tr>
            <th style={s.th}>Task</th>
            <th style={s.th}>Assigned To</th>
            <th style={s.th}>Priority</th>
            <th style={s.th}>Status</th>
          </tr>
        </thead>
        <tbody>
          {tasks.length === 0 ? (
            <tr>
              <td colSpan={4}>
                <div style={s.emptyState}>
                  <div style={{ fontSize: "2rem", marginBottom: 10, opacity: 0.4 }}>📭</div>
                  No tasks yet — create one above!
                </div>
              </td>
            </tr>
          ) : (
            tasks.map(task => (
              <tr key={task.id} style={{ transition: "background 0.15s" }}
                onMouseEnter={e => e.currentTarget.style.background = "var(--surface2)"}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
              >
                <td style={s.td}>
                  <div style={s.taskTitle}>{task.title}</div>
                  {task.description && <div style={s.taskDesc}>{task.description}</div>}
                </td>
                <td style={{ ...s.td, color: task.assignedTo ? "var(--text)" : "var(--muted)" }}>
                  {task.assignedUserName || "—"}
                </td>
                <td style={s.td}>
                  <span style={{ color: PRIORITY_COLOR[task.priority] || "var(--muted)", fontSize: "0.82rem", fontWeight: 500 }}>
                    ● {task.priority || "—"}
                  </span>
                </td>
                <td style={s.td}>
                  <StatusPill status={task.status} />
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <div style={s.pagination}>
        <span style={s.pageInfo}>Page {page + 1}</span>
        <div style={s.pageBtns}>
          <button style={s.pageBtn} disabled={page === 0} onClick={() => setPage(p => p - 1)}>
            ← Prev
          </button>
          <button style={s.pageBtn} disabled={!hasNext} onClick={() => setPage(p => p + 1)}>
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}

export default TaskList;
