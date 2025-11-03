import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { getUser, saveToken } from "../utils/auth";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleLogin = (e) => {
    e.preventDefault();
    const existingUser = getUser();

    if (!emailRegex.test(email)) {
      return setError("Invalid email format.");
    }
    if (!existingUser) {
      return setError("No user found. Please register first.");
    }
    if (existingUser.email === email && existingUser.password === password) {
      saveToken("example_token_123"); // simulate login token
      navigate("/home");
    } else {
      setError("Incorrect email or password.");
    }
  };

  return (
    <div className="auth-container min-h-screen flex items-center justify-center ng-gradiant-to-br from-blue-50 to-blue-100">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-96">
        <h2 className="text-2xl font-semibold text-center mb-6 text-gray-800">Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        /><br/>
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        /><br/>
        <button type="submit" className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">Login</button>
      </form>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <p className="text-sm text-center text-gray-500 mt-4">
          Don’t have an account?
          <Link to="/register" className="text-blue-600 hover:underline">Sign up</Link>
      </p>
      </div>
    </div>
  );
};

export default Login;
