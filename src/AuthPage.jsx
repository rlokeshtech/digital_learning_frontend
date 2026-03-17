import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AuthPage() {
  const [activeTab, setActiveTab] = useState("login");
  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleLoginChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  const handleRegisterChange = (e) => {
    setRegisterData({ ...registerData, [e.target.name]: e.target.value });
  };

  // 🔹 LOGIN
  const handleLogin = async (e) => {
    e.preventDefault();

    if (!loginData.email || !loginData.password) {
      alert("Please fill all login fields");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", loginData);

      alert(res.data.message);

      // Save user (optional)
      localStorage.setItem("user", JSON.stringify(res.data.user));

      // Navigate to courses page
      navigate("/courses");
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  // 🔹 REGISTER
  const handleRegister = async (e) => {
    e.preventDefault();

    const { name, email, password, confirmPassword } = registerData;

    if (!name || !email || !password || !confirmPassword) {
      alert("Please fill all registration fields");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/auth/register", {
        name,
        email,
        password,
      });

      alert(res.data.message);

      // After successful registration → switch to login tab
      setActiveTab("login");
    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6 sm:p-8">
        {/* Tabs */}
        <div className="grid grid-cols-2 mb-6 rounded-lg overflow-hidden border">
          <button
            onClick={() => setActiveTab("login")}
            className={`py-2 text-sm font-semibold transition ${
              activeTab === "login"
                ? "bg-indigo-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Login
          </button>
          <button
            onClick={() => setActiveTab("register")}
            className={`py-2 text-sm font-semibold transition ${
              activeTab === "register"
                ? "bg-indigo-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Register
          </button>
        </div>

        {/* Login Form */}
        {activeTab === "login" && (
          <form onSubmit={handleLogin} className="space-y-4">
            <h2 className="text-center text-2xl font-bold text-gray-800">
              Student Login
            </h2>

            <input
              type="email"
              name="email"
              value={loginData.email}
              onChange={handleLoginChange}
              placeholder="Enter your email"
              className="w-full rounded-lg border px-3 py-2"
            />

            <input
              type="password"
              name="password"
              value={loginData.password}
              onChange={handleLoginChange}
              placeholder="Enter your password"
              className="w-full rounded-lg border px-3 py-2"
            />

            <button
              type="submit"
              className="w-full mt-2 bg-indigo-600 text-white py-2.5 rounded-lg font-semibold hover:bg-indigo-700 transition"
            >
              Login
            </button>
          </form>
        )}

        {/* Register Form */}
        {activeTab === "register" && (
          <form onSubmit={handleRegister} className="space-y-4">
            <h2 className="text-center text-2xl font-bold text-gray-800">
              New Student Registration
            </h2>

            <input
              type="text"
              name="name"
              value={registerData.name}
              onChange={handleRegisterChange}
              placeholder="Full Name"
              className="w-full rounded-lg border px-3 py-2"
            />

            <input
              type="email"
              name="email"
              value={registerData.email}
              onChange={handleRegisterChange}
              placeholder="Email"
              className="w-full rounded-lg border px-3 py-2"
            />

            <input
              type="password"
              name="password"
              value={registerData.password}
              onChange={handleRegisterChange}
              placeholder="Password"
              className="w-full rounded-lg border px-3 py-2"
            />

            <input
              type="password"
              name="confirmPassword"
              value={registerData.confirmPassword}
              onChange={handleRegisterChange}
              placeholder="Confirm Password"
              className="w-full rounded-lg border px-3 py-2"
            />

            <button
              type="submit"
              className="w-full mt-2 bg-indigo-600 text-white py-2.5 rounded-lg font-semibold hover:bg-indigo-700 transition"
            >
              Register
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default AuthPage;




// import React, { useState } from 'react';
// import { useNavigate, useLocation } from 'react-router-dom';

// const AuthPage = () => {
//   const [activeTab, setActiveTab] = useState('login');
//   const [formData, setFormData] = useState({ email: '', password: '', name: '' });
//   const [error, setError] = useState('');
//   const navigate = useNavigate();
//   const location = useLocation();
//   const from = location.state?.from?.pathname || '/courses';

//   const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');
//     try {
//       const endpoint = activeTab === 'login' ? '/api/login' : '/api/register';
//       const res = await fetch(`http://localhost:5000${endpoint}`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(formData),
//       });
//       const data = await res.json();
//       if (res.ok) {
//         localStorage.setItem('token', data.token);
//         navigate(from, { replace: true });
//       } else {
//         setError(data.msg || 'Error occurred');
//       }
//     } catch (err) {
//       setError('Network error');
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-purple-50 to-white py-12 px-4">
//       <div className="max-w-md mx-auto bg-white/70 backdrop-blur-md rounded-3xl shadow-2xl p-8 border border-purple-100">
//         <h2 className="text-3xl font-bold text-center text-gray-800 mb-8 bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
//           Student {activeTab === 'login' ? 'Login' : 'Register'}
//         </h2>

//         {/* Tabs */}
//         <div className="flex bg-gray-100 rounded-xl p-1 mb-8">
//           <button
//             onClick={() => setActiveTab('login')}
//             className={`flex-1 py-3 px-4 font-medium rounded-lg transition-all ${activeTab === 'login' ? 'bg-purple-600 text-white shadow-md' : 'text-gray-600 hover:text-purple-600'}`}
//           >
//             Login
//           </button>
//           <button
//             onClick={() => setActiveTab('register')}
//             className={`flex-1 py-3 px-4 font-medium rounded-lg transition-all ${activeTab === 'register' ? 'bg-purple-600 text-white shadow-md' : 'text-gray-600 hover:text-purple-600'}`}
//           >
//             Register
//           </button>
//         </div>

//         <form onSubmit={handleSubmit} className="space-y-6">
//           {activeTab === 'register' && (
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
//               <input
//                 name="name"
//                 type="text"
//                 required
//                 onChange={handleChange}
//                 className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
//                 placeholder="Enter your name"
//               />
//             </div>
//           )}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
//             <input
//               name="email"
//               type="email"
//               required
//               onChange={handleChange}
//               className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
//               placeholder="student@example.com"
//             />
//           </div>
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
//             <input
//               name="password"
//               type="password"
//               required
//               onChange={handleChange}
//               className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
//               placeholder="••••••••"
//             />
//           </div>
//           {error && <p className="text-red-600 text-sm text-center">{error}</p>}
//           <button
//             type="submit"
//             className="w-full bg-purple-600 hover:bg-purple-700 text-white py-4 rounded-xl font-bold text-lg transition duration-300 shadow-lg"
//           >
//             {activeTab === 'login' ? 'Login' : 'Register'}
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default AuthPage;
