import { useState } from "react";
import AuthForm from "./components/AuthForm";
import Dashboard from "./pages/Dashboard";
import { authApi } from "./api";

const AUTH_KEY = "farm_tracker_auth";

const readStorage = () => {
  try {
    return JSON.parse(localStorage.getItem(AUTH_KEY)) || null;
  } catch (_error) {
    return null;
  }
};

export default function App() {
  const [auth, setAuth] = useState(readStorage);
  const [mode, setMode] = useState("login");

  const handleAuth = async (values) => {
    const request = mode === "signup" ? authApi.signup(values) : authApi.login(values);
    const response = await request;
    const data = response.data;
    localStorage.setItem(AUTH_KEY, JSON.stringify(data));
    setAuth(data);
  };

  const logout = () => {
    localStorage.removeItem(AUTH_KEY);
    setAuth(null);
    setMode("login");
  };

  if (!auth?.token) {
    return (
      <main className="centered">
        <AuthForm mode={mode} onSubmit={handleAuth} switchMode={() => setMode((m) => (m === "login" ? "signup" : "login"))} />
      </main>
    );
  }

  return <Dashboard auth={auth} logout={logout} />;
}
