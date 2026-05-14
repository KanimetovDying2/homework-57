export interface UserMutation {
  name: string;
  email: string;
  role: "user" | "editor" | "admin";
  isActive: boolean;
}

export interface User extends UserMutation {
  id: string;
}
