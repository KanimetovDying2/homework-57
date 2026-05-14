import type { User } from "../types";
interface Props {
  user: User;
  onDelete: (id: string) => void;
}

const UserItem = ({ user, onDelete }: Props) => {
  return (
    <div className="card">
      <div className="card-body">
        <h5 className="card-title">{user.name}</h5>
        <a href={`mailto:${user.email}`} className="card-link d-block mb-2">
          {user.email}
        </a>
        <p className="card-text">{user.role}</p>
        <span className={`badge ${user.isActive ? "bg-success" : "bg-danger"}`}>
          {user.isActive ? "Active" : "Not Active"}
        </span>
        <button
          className="btn btn-outline-danger btn-sm mt-auto ms-2"
          onClick={() => onDelete(user.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default UserItem;
