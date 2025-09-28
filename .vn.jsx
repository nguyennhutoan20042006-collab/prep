import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate, Outlet, Link, useNavigate } from "react-router-dom";

// ================= Utils =================
const API_URL = "https://your-backend.onrender.com/api";
async function apiRequest(endpoint, method = "GET", body) {
  const res = await fetch(`${API_URL}${endpoint}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  return res.json();
}

// ================= Components =================
function Navbar() {
  return (
    <nav className="p-4 bg-blue-600 text-white flex gap-4">
      <Link to="/dashboard">🏠 Dashboard</Link>
      <Link to="/listening">🎧 Listening</Link>
      <Link to="/speaking">🎤 Speaking</Link>
      <Link to="/reading">📖 Reading</Link>
      <Link to="/writing">✍️ Writing</Link>
      <Link to="/lessons">📂 Lessons</Link>
    </nav>
  );
}

function ProtectedRoute() {
  const token = localStorage.getItem("token");
  return token ? <Outlet /> : <Navigate to="/login" />;
}

// ================= Pages =================
function Landing() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-r from-blue-500 to-purple-600 text-white">
      <h1 className="text-5xl font-bold mb-6">Welcome to English Learning</h1>
      <p className="text-xl mb-4">Practice Listening, Speaking, Reading, Writing all in one place!</p>
      <Link to="/login" className="px-6 py-3 bg-yellow-400 text-black rounded-lg font-semibold">
        🚀 Get Started
      </Link>
    </div>
  );
}

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await apiRequest("/auth/login", "POST", { email, password });
    if (res.token) {
      localStorage.setItem("token", res.token);
      navigate("/dashboard");
    } else {
      alert(res.msg || "Login failed");
    }
  };

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gray-100">
      <h2 className="text-3xl font-bold mb-4">🔑 Login</h2>
      <form className="flex flex-col gap-3 w-80" onSubmit={handleSubmit}>
        <input type="email" placeholder="Email" className="p-2 border" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" className="p-2 border" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button className="p-2 bg-blue-500 text-white">Login</button>
      </form>
      <p className="mt-2">No account? <Link to="/register" className="text-blue-600">Register</Link></p>
    </div>
  );
}

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await apiRequest("/auth/register", "POST", { email, password });
    if (res.success) {
      alert("Register successful! Please login.");
      navigate("/login");
    } else {
      alert(res.msg || "Register failed");
    }
  };

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gray-100">
      <h2 className="text-3xl font-bold mb-4">📝 Register</h2>
      <form className="flex flex-col gap-3 w-80" onSubmit={handleSubmit}>
        <input type="email" placeholder="Email" className="p-2 border" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" className="p-2 border" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button className="p-2 bg-green-500 text-white">Register</button>
      </form>
      <p className="mt-2">Already have an account? <Link to="/login" className="text-blue-600">Login</Link></p>
    </div>
  );
}

function Dashboard() {
  return (
    <div>
      <Navbar />
      <div className="p-4">
        <h2 className="text-2xl font-bold">📊 Dashboard</h2>
        <p>Select a skill from the navbar to start practicing!</p>
      </div>
    </div>
  );
}

function Listening() {
  return (
    <div>
      <Navbar />
      <div className="p-4">
        <h2 className="text-2xl font-bold">🎧 Listening Practice</h2>
        <p>Upload audio or listen to practice files here.</p>
      </div>
    </div>
  );
}

function Speaking() {
  return (
    <div>
      <Navbar />
      <div className="p-4">
        <h2 className="text-2xl font-bold">🎤 Speaking Practice</h2>
        <p>Record your voice and get AI feedback.</p>
      </div>
    </div>
  );
}

function Reading() {
  return (
    <div>
      <Navbar />
      <div className="p-4">
        <h2 className="text-2xl font-bold">📖 Reading Practice</h2>
        <p>Read passages and answer comprehension questions.</p>
      </div>
    </div>
  );
}

function Writing() {
  return (
    <div>
      <Navbar />
      <div className="p-4">
        <h2 className="text-2xl font-bold">✍️ Writing Practice</h2>
        <textarea className="border w-full h-40 p-2" placeholder="Write your essay here..."></textarea>
        <button className="mt-2 p-2 bg-purple-500 text-white">Check with AI</button>
      </div>
    </div>
  );
}

function Lessons() {
  return (
    <div>
      <Navbar />
      <div className="p-4">
        <h2 className="text-2xl font-bold">📂 Lessons</h2>
        <p>Upload and manage your lessons here.</p>
      </div>
    </div>
  );
}

// ================ App =================
function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/listening" element={<Listening />} />
        <Route path="/speaking" element={<Speaking />} />
        <Route path="/reading" element={<Reading />} />
        <Route path="/writing" element={<Writing />} />
        <Route path="/lessons" element={<Lessons />} />
      </Route>
    </Routes>
  );
}

// ================ Render =================
ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);