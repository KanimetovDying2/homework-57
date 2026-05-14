import { useState } from "react";
import type { UserMutation } from "../types";

interface Props {
  onSubmit: (data: UserMutation) => void;
}

const UserForm = ({ onSubmit }: Props) => {
  const [form, setForm] = useState<UserMutation>({
    name: "",
    email: "",
    role: "user",
    isActive: false,
  });

  const handleCheck = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((form) => ({ ...form, isActive: e.target.checked }));
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setForm((form) => ({ ...form, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit(form);

    setForm({
      name: "",
      email: "",
      role: "user",
      isActive: false,
    });
  };

  return (
    <>
      <form
        onSubmit={handleSubmit}
        className="d-flex align-items-center mb-5 p-3 border rounded shadow-sm"
      >
        <input
          className="form-control"
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Name..."
          required
        />
        <input
          className="form-control"
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email..."
          required
        />
        <select
          name="role"
          value={form.role}
          onChange={handleChange}
          className="form-select"
        >
          <option value="user">User</option>
          <option value="editor">Editor</option>
          <option value="admin">Admin</option>
        </select>
        <div className="form-check mb-0 text-nowrap">
          <label className="me-3">
            Is active?
            <input
              className="ms-2"
              type="checkbox"
              name="isActive"
              checked={form.isActive}
              onChange={handleCheck}
            ></input>
          </label>
        </div>
        <button type="submit" className="btn btn-primary text-nowrap ms-auto">
          Add User
        </button>
      </form>
    </>
  );
};

export default UserForm;
