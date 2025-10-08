{/*import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMessage("");

    // קבלת רשימת המשתמשים השמורים מה־localStorage
    const savedUsers = JSON.parse(localStorage.getItem("users")) || [];

    // חיפוש אם המשתמש קיים
    const existingUser = savedUsers.find(
      (user) => user.email === email && user.password === password
    );

    if (existingUser) {
      // שמירה של המשתמש המחובר כ־"currentUser"
      localStorage.setItem("currentUser", JSON.stringify(existingUser));
      navigate("/profile"); // מעבר לעמוד פרופיל
    } else {
      setErrorMessage("האימייל או הסיסמה שגויים ❌");
    }
  };

  return (
    <div
      dir="rtl"
      className="relative min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 flex items-center justify-center p-6"
    >
      {/* רקעים דינמיים */}
      {/*<div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-200 rounded-full opacity-30 animate-pulse blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-pink-200 rounded-full opacity-30 animate-pulse blur-2xl"></div>

      {/* כרטיס מרכזי */}
      {/*<section className="relative z-10 bg-white bg-opacity-80 backdrop-blur-md rounded-3xl shadow-2xl p-8 w-full max-w-xl">
        <h2 className="text-3xl font-bold mb-8 text-center">התחברות</h2>

        {errorMessage && (
          <div className="mb-4 p-2 bg-red-100 text-red-700 rounded">
            {errorMessage}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="space-y-4 bg-white p-6 rounded-xl shadow"
        >
          <div>
            <label className="block mb-1 font-medium">אימייל</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border rounded-md px-3 py-2"
              placeholder="you@example.com"
              required
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">סיסמה</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border rounded-md px-3 py-2"
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition"
          >
            התחברות
          </button>

          <p className="text-sm text-gray-500 mt-2 text-center">
            אין לך משתמש?{" "}
            <Link to="/register" className="text-indigo-600 hover:underline">
              לחץ להרשמה
            </Link>
          </p>
        </form>
      </section>
    </div>
  );
}
*/}

import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login({ setUser }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMessage("");

    // משתמשים שמורים
    const savedUsers = JSON.parse(localStorage.getItem("users")) || [];

    const existingUser = savedUsers.find(
      (user) => user.email === email && user.password === password
    );

    if (existingUser) {
      localStorage.setItem("currentUser", JSON.stringify(existingUser));
      setUser(existingUser);
      navigate("/profile");
    } else {
      setErrorMessage("האימייל או הסיסמה שגויים ❌");
    }
  };

  return (
    <div dir="rtl" className="flex justify-center items-center min-h-screen">
      <form onSubmit={handleSubmit} className="p-6 bg-white rounded shadow max-w-md w-full space-y-4">
        <h2 className="text-2xl font-bold text-center">התחברות</h2>
        {errorMessage && <p className="text-red-600">{errorMessage}</p>}
        <input type="email" placeholder="אימייל" value={email} onChange={e => setEmail(e.target.value)} required className="w-full border rounded p-2" />
        <input type="password" placeholder="סיסמה" value={password} onChange={e => setPassword(e.target.value)} required className="w-full border rounded p-2" />
        <button type="submit" className="w-full bg-indigo-600 text-white p-2 rounded hover:bg-indigo-700 transition">התחברות</button>
        <p className="text-center text-sm">אין לך משתמש? <Link to="/register" className="text-indigo-600">הרשמה</Link></p>
      </form>
    </div>
  );
}
