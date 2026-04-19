import { useState } from "react";
import API from "../services/api";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await API.post("/auth/login", form);
      localStorage.setItem("token", res.data.token);
      navigate("/home");
    } catch {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-br from-blue-100 to-blue-300">
      <div className="bg-white p-8 rounded-xl shadow-lg w-96">
        <h1 className="text-2xl font-bold text-center text-blue-600 mb-2">
          Task Manager Application
        </h1>
        <p className="text-center text-gray-500 mb-6">
          Login
        </p>
        <input
          className="border w-full p-3 mb-4 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Enter Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          className="border w-full p-3 mb-5 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          type="password"
          placeholder="Enter Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <button
          className="bg-blue-600 hover:bg-blue-700 transition text-white w-full py-3 rounded font-semibold"
          onClick={handleLogin}
        >
          Login
        </button>
        <p className="text-center mt-4 text-sm text-gray-600">
          Don’t have an account?{" "}
          <Link to="/register" className="text-blue-600 font-semibold hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}