import { useState } from "react";
import Login from "./Login";
import AdminLayout from "./AdminLayout";
import "./admin.css";

export default function Mainuipage() {
  const [loggedIn, setLoggedIn] = useState(false);

  return loggedIn ? (
    <AdminLayout onLogout={() => setLoggedIn(false)} />
  ) : (
    <Login onLogin={() => setLoggedIn(true)} />
  );
}