import UserForm from "./components/UserForm";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import AssignTask from "./components/AssignTask";

const styles = {
  wrapper: {
    position: "relative",
    zIndex: 1,
    maxWidth: 1100,
    margin: "0 auto",
    padding: "40px 24px 60px",
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 48,
  },
  logoArea: { display: "flex", alignItems: "center", gap: 12 },
  logoIcon: {
    width: 40, height: 40,
    background: "linear-gradient(135deg, #5b8df6, #8b5cf6)",
    borderRadius: 10,
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: 20,
  },
  logoText: {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 800,
    fontSize: "1.15rem",
    letterSpacing: "-0.02em",
    color: "#e8eaf0",
  },
  logoSub: { fontSize: "0.75rem", color: "#636880", marginTop: 2 },
  badge: {
    background: "rgba(91,141,246,0.12)",
    border: "1px solid rgba(91,141,246,0.25)",
    color: "#5b8df6",
    fontSize: "0.72rem",
    fontWeight: 500,
    padding: "4px 10px",
    borderRadius: 20,
    letterSpacing: "0.05em",
    textTransform: "uppercase",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 16,
    marginBottom: 16,
  },
};

function App() {
  return (
    <div style={styles.wrapper}>
      <header style={styles.header}>
        <div style={styles.logoArea}>
          <div style={styles.logoIcon}>⚡</div>
          <div>
            <div style={styles.logoText}>FlowDesk</div>
            <div style={styles.logoSub}>Task &amp; Workflow Management</div>
          </div>
        </div>
        <span style={styles.badge}>v1.0 Beta</span>
      </header>

      <div style={styles.grid}>
        <UserForm />
        <TaskForm />
        <AssignTask />
      </div>

      <TaskList />
    </div>
  );
}

export default App;
