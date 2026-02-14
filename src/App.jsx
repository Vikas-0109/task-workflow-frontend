import UserForm from "./components/UserForm";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import AssignTask from "./components/AssignTask";

function App() {
  return (
    <div className="container-fluid bg-dark min-vh-100">
      <div className="container py-5">

        <h2 className="text-center text-light mb-5">
          Task & Workflow Management System
        </h2>

        <div className="row g-4">
          <div className="col-md-4">
            <UserForm />
          </div>

          <div className="col-md-4">
            <TaskForm />
          </div>

          <div className="col-md-4">
            <AssignTask />
          </div>
        </div>

        <div className="row mt-5">
          <div className="col-md-8 mx-auto">
            <TaskList />
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;
