import type { User } from "../types";
import UserItem from "./UserItem";
interface Props {
  users: User[];
  onDelete: (id: string) => void;
}

const Users = ({ users, onDelete }: Props) => {
  return (
    <div className="row">
      {users.length === 0 ? (
        <p>Create your first Users to see them.</p>
      ) : (
        users.map((eachUser) => (
          <div key={eachUser.id} className="col-md-4 mb-4">
            <UserItem user={eachUser} onDelete={onDelete} />
          </div>
        ))
      )}
    </div>
  );
};

export default Users;
