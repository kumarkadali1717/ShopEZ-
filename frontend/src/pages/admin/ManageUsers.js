import React, { useEffect, useState } from 'react';
import { getUsers, deleteUser } from '../../services/orderService';

// Admin page: view and remove users
const ManageUsers = () => {
  const [users, setUsers] = useState([]);

  const loadUsers = () => getUsers().then(setUsers);

  useEffect(() => { loadUsers(); }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Delete this user?')) {
      await deleteUser(id);
      loadUsers();
    }
  };

  return (
    <div className="container py-4">
      <h3 className="mb-4">Manage Users</h3>
      <table className="table">
        <thead>
          <tr><th>Name</th><th>Email</th><th>Role</th><th></th></tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u._id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td><span className="badge bg-info">{u.role}</span></td>
              <td>
                {u.role !== 'admin' && (
                  <button className="btn btn-sm btn-danger" onClick={() => handleDelete(u._id)}>Delete</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ManageUsers;
