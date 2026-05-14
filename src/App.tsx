import { useState } from "react";
import type { User, UserMutation } from "./types";
import "./App.css";

function App() {
  const [users, setUsers] = useState<User[]>([]);

  const addUser = (userFromForm: UserMutation) => {
    const newUser: User = { ...userFromForm, id: crypto.randomUUID() };
    setUsers((users) => [...users, newUser]);
  };

  return <></>;
}

export default App;
