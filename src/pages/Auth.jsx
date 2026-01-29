import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const Auth = () => {
  const [action, setAction] = useState("Sign Up");

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();

  // Load users from localStorage
  const getUsers = () => JSON.parse(localStorage.getItem("users")) || [];
  const saveUsers = (users) =>
    localStorage.setItem("users", JSON.stringify(users));

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const users = getUsers();

    if (action === "Login") {
      if (!email || !password) {
        setError("Email and password are required");
        return;
      }

      const validUser = users.find(
        (u) => u.email === email && u.password === password,
      );

      if (!validUser) {
        setError("Invalid email or password");
        return;
      }

      login();
      setSuccess("Login successful! Redirecting...");
      setTimeout(() => navigate("/dashboard"), 800);
      return;
    }

    // SIGN UP FLOW
    if (!firstName || !lastName || !email || !password || !confirmPassword) {
      setError("All fields are required");
      return;
    }

    if (users.some((u) => u.email === email)) {
      setError("User already exists");
      return;
    }

    if (password !== confirmPassword) {
      setError("Password does not match");
      return;
    }

    const newUser = { firstName, lastName, email, password };
    const updated = [...users, newUser];
    saveUsers(updated);

    setFirstName("");
    setLastName("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");

    setSuccess("Account created successfully! Please login.");
    setAction("Login");
  };

  return (
    <div className="flex-1 flex items-center justify-center p-5 text-black">
      <div className="w-full max-w-275 min-h-130 bg-white rounded-2xl flex overflow-hidden">
        {/* Image Section */}
        <div
          className="flex-1 relative bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1601315488950-3b5047998b38?q=80&w=1074&auto=format&fit=crop)",
          }}
        >
          <div className="absolute inset-5 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center">
            <h2 className="text-white text-2xl font-semibold">
              {action === "Sign Up" ? "Lets get Started!" : "Welcome back!"}
            </h2>
          </div>
        </div>

        {/* Form Section */}
        <div className="flex-1 text-center">
          <div className="p-5">
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <h1 className="text-2xl font-bold">{action}</h1>

              {action !== "Login" && (
                <div className="flex gap-5">
                  <div className="flex-1 text-left">
                    <label className="text-lg font-medium">First Name</label>
                    <input
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      type="text"
                      placeholder="Enter your first name"
                      className="w-full mt-1 p-2 border rounded"
                    />
                  </div>

                  <div className="flex-1 text-left">
                    <label className="text-lg font-medium">Last Name</label>
                    <input
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      type="text"
                      placeholder="Enter your last name"
                      className="w-full mt-1 p-2 border rounded"
                    />
                  </div>
                </div>
              )}

              <div className="flex flex-col items-start">
                <label className="text-lg font-medium">E-mail</label>
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  placeholder="Enter your email"
                  className="w-full mt-1 p-2 border rounded"
                />
              </div>

              <div className="flex flex-col items-start">
                <label className="text-lg font-medium">Password</label>
                <input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  type="password"
                  placeholder="Create new password"
                  className="w-full mt-1 p-2 border rounded"
                />
              </div>

              {action !== "Login" && (
                <div className="flex flex-col items-start">
                  <label className="text-lg font-medium">
                    Confirm Password
                  </label>
                  <input
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    type="password"
                    placeholder="Re-enter your password"
                    className="w-full mt-1 p-2 border rounded"
                  />
                </div>
              )}

              {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
              {success && (
                <p className="text-green-600 text-sm mt-2">{success}</p>
              )}

              <div>
                <button
                  type="submit"
                  className="w-full py-2 rounded-lg bg-blue-600 text-white text-lg font-bold shadow-lg active:scale-[0.98] transition"
                >
                  {action === "Sign Up" ? "Create Account" : "Login"}
                </button>
              </div>

              {action === "Login" ? (
                <p className="text-sm">
                  New here?{" "}
                  <span
                    className="text-purple-600 underline cursor-pointer font-medium"
                    onClick={() => {
                      setAction("Sign Up");
                      setError("");
                    }}
                  >
                    Create Account
                  </span>
                </p>
              ) : (
                <p className="text-sm">
                  Already registered?{" "}
                  <span
                    className="text-purple-600 underline cursor-pointer font-medium"
                    onClick={() => {
                      setAction("Login");
                      setError("");
                    }}
                  >
                    Login
                  </span>
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
