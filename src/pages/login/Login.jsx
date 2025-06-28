import React, { useState, useEffect } from "react";
import { useTheme } from "../../ThemeProvider/ThemeProvider";
import { useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";

const Login = () => {
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [isMounted, setIsMounted] = useState(false);
  const { theme } = useTheme();
  const navigate = useNavigate();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCredentials({ ...credentials, [name]: value });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    const exampleUser = {
      email: "test@example.com",
      password: "password123",
    };

    if (
      credentials.email === exampleUser.email &&
      credentials.password === exampleUser.password
    ) {
      toast.success("Login successful!");
      setTimeout(() => navigate("/dashboard"), 1500);
    } else {
      toast.error("Invalid email or password!");
    }
  };

  if (!isMounted) return null;

  return (
    <div
      className={`flex items-center justify-center min-h-screen ${
        theme === "dark"
          ? "bg-gradient-to-r from-gray-800 to-black"
          : "bg-[color:_#faf0e6] lg:bg-gradient-to-r lg:from-[#faf0e6] lg:via-[#fff8e7] lg:to-[#faebd7]"
      }`}
    >
      <Toaster />
      <div className="flex flex-col w-full max-w-md p-6 bg-white rounded-lg shadow-lg dark:bg-gray-900">
        <h2 className="mt-4 text-3xl font-bold text-center">Welcome Back</h2>
        <p className="mt-2 text-sm text-center">
          Please sign in to your account
        </p>

        <form className="mt-6 space-y-4" onSubmit={handleLogin}>
          <div>
            <label htmlFor="email" className="block text-sm font-medium">
              Email
            </label>
            <Input
              type="email"
              id="email"
              name="email"
              value={credentials.email}
              onChange={handleInputChange}
              placeholder="Enter your email"
              required
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium">
              Password
            </label>
            <Input
              type="password"
              id="password"
              name="password"
              value={credentials.password}
              onChange={handleInputChange}
              placeholder="Enter your password"
              required
            />
          </div>
          <Button
            type="submit"
            className="w-full bg-[#cdb891] hover:bg-[#c3b091]"
          >
            Login
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Login;
