import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { saveUser, getUser } from "../utils/auth";

const Register = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  // const [confirm, setConfirm] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) navigate("/main");
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // const validate = () => {
  //   const newErrors = {};
  //   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+/;
  //   if (!emailRegex.test(email)) newErrors.email = "Invalid email format";
  //   if (password.length < 6) newErrors.password = "Password must be at least 6 characters";
  //   if (password !== confirm) newErrors.confirm = "Please do not match";
  // };

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/; // min 6 chars, 1 letter + 1 number

  const handleRegister = (e) => {
    e.preventDefault();
    const existingUser = getUser();

    if (!emailRegex.test(email)) {
      return setError("Invalid email format.");
    }
    if (!passwordRegex.test(password)) {
      return setError("Password must be at least 6 characters with a number.");
    }
    if (existingUser && existingUser.email === email) {
      return setError("User already exists. Please login.");
    }

    saveUser({ email, password });
    alert("Registered successfully!");
    navigate("/login");
  };

  return (
    <div className="auth-container mi-h-screen flex items-center justify-center bg-gradiant-to-br from-green-50 to-green-100">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-96">
        <h2 className="text-2xl font-semibold text-center mb-6 text-gray-800">Register</h2>
      <form onSubmit={handleRegister}>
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
        <button type="submit" className="w-full py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">Register</button>
      </form>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <p className="text-sm text-center text-gray-500 mt-4">
          Already have an account?
          <Link to="/login" className="text-blue-600 hover:underline">Login</Link>
      </p>
      </div>
    </div>
  );
};

export default Register;
