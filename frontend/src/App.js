import { useState } from "react";
import Login from "./Login";
import Register from "./Register";
import Dashboard from "./Dashboard";
import "./App.css";

function App() {
  const [page, setPage] = useState("login");
  const [token, setToken] = useState(null);

  if (!token) {
    return page === "login"
      ? <Login setToken={setToken} setPage={setPage} />
      : <Register setPage={setPage} />;
  }

  return <Dashboard />;
}

export default App;