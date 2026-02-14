import { useState } from "react";
import api from "../api";

function UserForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("EMPLOYEE");

  const createUser = () => {
    api.post("/users", { name, email, role })
      .then(() => {
        alert("User created successfully");
        setName("");
        setEmail("");
        setRole("EMPLOYEE");
      });
  };

  return (
    <div className="card shadow-lg">
      <div className="card-body">
        <h5 className="card-title mb-4">Create User</h5>

        <input
          className="form-control mb-3"
          placeholder="Enter name"
          value={name}
          onChange={e => setName(e.target.value)}
        />

        <input
          className="form-control mb-3"
          placeholder="Enter email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        <select
          className="form-select mb-4"
          value={role}
          onChange={e => setRole(e.target.value)}
        >
          <option>ADMIN</option>
          <option>MANAGER</option>
          <option>EMPLOYEE</option>
        </select>

                    <button
  type="button"
  className="btn btn-primary w-100"
  onClick={createUser}
>
  Create User
</button>

      </div>
    </div>
  );
}

export default UserForm;
