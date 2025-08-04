import React, { useState } from "react";
import axios from "axios";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [err, setErr] = useState("");

  const fetchUsers = async () => {
    try {
      const response = await axios.get("http://localhost:3000/api/users");

      setUsers(response.data.data);
      setErr("");
    } catch (err) {
      setErr("Failed to fetch users");
    }
  };

  return (
    <div>
      <button onClick={fetchUsers}>Listuser</button>
      <br></br>
      <br></br>

      {err && <p style={{ color: "red" }}>{err}</p>}

      {/* {users.length > 0 ? (
        <ul>
          {users.map((user) => (
            <li key={user.userid}>
              {user.username} - {user.email}
            </li>
          ))}
        </ul>
      ) : (
        <p>No User</p>
      )} */}

      {users.length > 0 ? (
        <table border="1" cellPadding="8" cellSpacing="0">
          <thead>
            <tr>
              <th>User ID</th>
              <th>Username</th>
              <th>Email</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.userid}>
                <td>{user.userId}</td>
                <td>{user.username}</td>
                <td>{user.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No User</p>
      )}
    </div>
  );
}
