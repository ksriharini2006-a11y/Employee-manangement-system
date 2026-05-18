import axios from "axios";
import { useState } from "react";

export default function Login({ setToken, setPage }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/login", {
        email,
        password,
      });

      setToken(res.data.token);
      setPage("dashboard");
    } catch (err) {
      alert("Invalid Login");
    }
  };

  return (
    <div className="container">
      <h2>Login</h2>

      <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
      <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />

      <button onClick={login}>Login</button>

      <p onClick={() => setPage("register")} style={{ cursor: "pointer" }}>
        Create account
      </p>
    </div>
  );
}