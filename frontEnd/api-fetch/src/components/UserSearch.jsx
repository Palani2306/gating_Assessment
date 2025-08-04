import React, { useState } from "react";
import axios from "axios";

export default function UserSearch() {
  const [userId, setUserId] = useState("");
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  const fetchUser = async (e) => {
    e.preventDefault();

    if (!userId.trim()) {
      setError("Please enter a user ID.");
      setUser(null);
      return;
    }

    try {
      const response = await axios.get(
        `http://localhost:3000/api/user/${userId}`
      );
      setUser(response.data.data);
      setError("");
      setUserId("");
    } catch (err) {
      setUser(null);
      setError("No user found with this ID.");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Search User by ID</h2>
      <form onSubmit={fetchUser}>
        <input
          type="text"
          placeholder="Enter User ID"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
        />
        <tab></tab>
        <button type="submit">Search</button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* {user && (
        <div style={{ marginTop: "20px" }}>
          <h3>User Details</h3>
          <p>
            <strong>ID:</strong> {user.userId}
          </p>
          <p>
            <strong>Name:</strong> {user.username}
          </p>
          <p>
            <strong>Email:</strong> {user.email}
          </p>
        </div>
      )} */}

      {user && (
        <div style={{ marginTop: "20px" }}>
          <h3>User Details</h3>
          <table border="1" cellPadding="8" cellSpacing="0">
            <thead>
              <tr>
                <th>User ID</th>
                <th>Username</th>
                <th>Email</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{user.userId}</td>
                <td>{user.username}</td>
                <td>{user.email}</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
