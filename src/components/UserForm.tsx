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
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Name..."
          required
        />
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email..."
          required
        />
        <select name="role" value={form.role} onChange={handleChange}>
          <option value="user">User</option>
          <option value="editor">Editor</option>
          <option value="admin">Admin</option>
        </select>
        <label>
          Is active?
          <input
            type="checkbox"
            name="isActive"
            checked={form.isActive}
            onChange={handleCheck}
          ></input>
        </label>
        <button type="submit">Добавить пользователя</button>
      </form>
    </>
  );
};

export default UserForm;
