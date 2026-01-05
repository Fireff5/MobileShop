import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import "./Login.css";

const Login = ({ onLogin }) => {   // ✅ accept onLogin prop from App.js
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (res.ok) {
        // ✅ Store token in localStorage
        localStorage.setItem("token", data.token); 

        setSuccessMsg("✅ Login successful!");
        setErrorMsg('');

        setTimeout(() => {
          if (onLogin) onLogin();   // ✅ tell App.js we’re logged in
          navigate("/");            // ✅ go to Home
        }, 800);
      } else {
        setErrorMsg(`❌ ${data.error || "Login failed"}`);
        setSuccessMsg('');
      }
    } catch (err) {
      console.error("❌ Fetch error:", err.message);
      setErrorMsg("❌ Failed to connect to server");
      setSuccessMsg('');
    }
  };

  return (
    <div className="login-page flex justify-center items-center min-h-screen bg-gray-100">
      <div className="login-box bg-white p-6 rounded-xl shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>

        {successMsg && <p className="text-green-600 mb-2">{successMsg}</p>}
        {errorMsg && <p className="text-red-600 mb-2">{errorMsg}</p>}

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            className="p-2 border rounded-lg"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            className="p-2 border rounded-lg"
          />
          <button 
            type="submit" 
            className="bg-blue-600 text-white p-2 rounded-lg mt-2 hover:bg-blue-700 transition"
          >
            Login
          </button>
        </form>

        <p className="mt-4 text-center text-gray-600">
          Don't have an account?{" "}
          <Link to="/register" className="text-blue-600 hover:underline">
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
