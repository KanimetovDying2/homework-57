import { useState } from "react";
import type { User, UserMutation } from "./types";
import "./App.css";
import UserForm from "./components/UserForm";
import Users from "./components/Users";

function App() {
  const [users, setUsers] = useState<User[]>([
    {
      id: crypto.randomUUID(),
      name: "Kyro",
      email: "kyro@requiem.com",
      role: "admin",
      isActive: true,
    },
    {
      id: crypto.randomUUID(),
      name: "Nomi",
      email: "Nomi@requiem.com",
      role: "user",
      isActive: true,
    },
    {
      id: crypto.randomUUID(),
      name: "Joy",
      email: "Joy@requiem.com",
      role: "editor",
      isActive: false,
    },
  ]);

  const addUser = (userFromForm: UserMutation) => {
    const newUser: User = { ...userFromForm, id: crypto.randomUUID() };
    setUsers((users) => [...users, newUser]);
  };

  return (
    <div className="container mt-5">
      <UserForm onSubmit={addUser} />
      <Users users={users}></Users>
    </div>
  );
}

export default App;
