import { useState } from "react";
import type { User, UserMutation } from "./types";
import "./App.css";
import UserForm from "./components/UserForm";
import Users from "./components/Users";

function App() {
  const [users, setUsers] = useState<User[]>([]);

  const addUser = (userFromForm: UserMutation) => {
    const newUser: User = { ...userFromForm, id: crypto.randomUUID() };
    setUsers((users) => [...users, newUser]);
  };

  const deleteUser = (id: string) => {
    setUsers((users) => users.filter((eachUser) => eachUser.id !== id));
  };

  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-md-4">
          <UserForm onSubmit={addUser} />
        </div>
        <div className="col-md-8">
          <Users users={users} onDelete={deleteUser}></Users>
        </div>
      </div>
    </div>
  );
}

export default App;
