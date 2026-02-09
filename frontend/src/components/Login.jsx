// const handleLogin = async () => {
//   try {
//     const response = await axios.post('/api/users/login', { username, password });
//     localStorage.setItem('token', response.data.token);
//     setLoggedIn(true);
//   } catch (err) {
//     if (err.response && err.response.status === 403) {
//       // Show the specific popup for single-device restriction
//       window.alert('You are already logged in on another device.');
//     } else {
//       window.alert('Invalid username/password');
//     }
//   }
// };

import { useState } from "react";
import axios from "axios";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/users/login",
        { username, password }
      );

      localStorage.setItem("token", res.data.token);
      alert("Login successful");
    } catch (err) {
      alert("Invalid username or password");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen">
      <form
        onSubmit={handleLogin}
        className="p-6 bg-white shadow-lg rounded w-80"
      >
        <h2 className="text-xl mb-4 font-bold text-center">Login</h2>

        <input
          type="text"
          placeholder="Username"
          className="w-full mb-3 p-2 border rounded"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-3 p-2 border rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-500 text-white p-2 rounded"
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;