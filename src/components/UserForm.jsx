import { useState } from "react";
import api from "../api";
import { useToast, Toast } from "./Toast";

function UserForm() {
  const [name, setName]   = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole]   = useState("EMPLOYEE");
  const [loading, setLoading] = useState(false);
  const { toast, showToast } = useToast();

  const createUser = () => {
    if (!name.trim() || !email.trim()) {
      showToast("Please fill in all fields", "error");
      return;
    }
    setLoading(true);
    api.post("/users", { name, email, role })
      .then(() => {
        showToast("User created successfully!");
        setName(""); setEmail(""); setRole("EMPLOYEE");
      })
      .catch(() => showToast("Failed to create user", "error"))
      .finally(() => setLoading(false));
  };

  return (
    <>
      <div className="card">
        <div className="card-header">
          <div className="card-icon icon-blue">👤</div>
          <span className="card-title">Create User</span>
        </div>

        <div className="field">
          <label>Full Name</label>
          <input
            type="text"
            placeholder="e.g. Vikas Sharma"
            value={name}
            onChange={e => setName(e.target.value)}
          />
        </div>

        <div className="field">
          <label>Email Address</label>
          <input
            type="email"
            placeholder="vikas@company.com"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
        </div>

        <div className="field">
          <label>Role</label>
          <select value={role} onChange={e => setRole(e.target.value)}>
            <option value="EMPLOYEE">Employee</option>
            <option value="MANAGER">Manager</option>
            <option value="ADMIN">Admin</option>
          </select>
        </div>

        <button
          className="btn btn-blue"
          onClick={createUser}
          disabled={loading}
        >
          {loading ? "Creating…" : "Create User"}
        </button>
      </div>

      <Toast toast={toast} />
    </>
  );
}

export default UserForm;
