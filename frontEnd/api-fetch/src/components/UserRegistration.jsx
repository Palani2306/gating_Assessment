import axios from "axios";
import React, { useState } from "react";

export default function UserRegistration() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const userForm = async (e) => {
    e.preventDefault();

    if (name.trim().length < 2) {
      return setErr("Name must be at least 2 characters long");
    }

    if (!validateEmail(email)) {
      return setErr("Please enter a valid email address");
    }

    try {
      const response = await axios.post("http://localhost:3000/api/users", {
        username: name,
        email: email,
      });

      console.log("User created:", response.data);
      alert("User registered successfully!");
      setErr("");
      setName("");
      setEmail("");
    } catch (error) {
      console.error(error);
      setErr("Failed to register user");
    }
  };

  return (
    <>
      <div>
        <h2>User Registration</h2>
        <form onSubmit={userForm}>
          Name:
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <br />
          <br />
          Email:
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <br />
          <br />
          <button type="submit">Submit</button>
        </form>
        {err && <p style={{ color: "red" }}>{err}</p>}
      </div>
    </>
  );
}
