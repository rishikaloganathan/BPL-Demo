import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import login from "../images/login.png";
import loginlogo from "../images/login logo.png";
import { ArrowRight } from "lucide-react";
import Toast from "../Components/Toast/Toast";

const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success",
  });

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "username") {
      if (/^\d*$/.test(value)) {
        setForm((prev) => ({
          ...prev,
          [name]: value,
        }));
      }
    } else {
      setForm((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  // Login submit with API
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.username || !form.password) {
      setToast({
        show: true,
        message: "Please enter User ID and Password",
        type: "error",
      });
      return;
    }

    try {
      const response = await fetch("http://localhost:3000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: form.username,
          password: form.password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setToast({
          show: true,
          message: data.message || "Login Successful",
          type: "success",
        });

        setTimeout(() => {
          navigate("/users");
        }, 1000);
      } else {
        setToast({
          show: true,
          message: data.message || "Invalid User ID or Password",
          type: "error",
        });
      }
    } catch (error) {
      setToast({
        show: true,
        message: "Server Error",
        type: "error",
      });
    }
  };

  return (
    <div className="w-screen h-screen flex bg-white overflow-hidden relative">

      {/* Toast */}
      {toast.show && (
        <Toast
          show={toast.show}
          message={toast.message}
          type={toast.type}
          onClose={() =>
            setToast({ show: false, message: "", type: "success" })
          }
        />
      )}

      {/* LEFT SIDE */}
      <div className="w-full md:w-1/3 flex items-center justify-center">
        <div className="w-full max-w-sm px-6">

          {/* Logo */}
          <img
            src={loginlogo}
            alt="logo"
            className="w-80 object-contain mt-20"
          />

          {/* Title */}
          <h2 className="text-2xl font-bold text-[#272757] mt-10">
            Login
          </h2>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5 mt-8">

            {/* User ID */}
            <div>
              <label className="block text-[15px] font-semibold text-[#272757] mb-3">
                User ID
              </label>
              <input
                type="text"
                name="username"
                placeholder="Enter User ID"
                value={form.username}
                onChange={handleChange}
                className="w-full border border-[#D5D5EC] text-[15px] text-black rounded-md px-3 py-2 pl-4"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-[15px] font-semibold text-[#272757] mb-3">
                Password
              </label>
              <input
                type="password"
                name="password"
                placeholder="Enter Password"
                value={form.password}
                onChange={handleChange}
                className="w-full border border-[#D5D5EC] text-[15px] text-black rounded-md px-3 py-2 pl-4"
              />
            </div>

            {/* Forgot */}
            <div className="text-right text-[15px] text-[#272757] cursor-pointer underline">
              Forgot Password?
            </div>

            {/* Button */}
            <div className="flex justify-center">
              <button
                type="submit"
                className="w-full h-[45px] bg-[#3F3F8D] text-white text-[15px] py-3 rounded-md hover:bg-[#3e3e85] transition duration-300 font-semibold"
              >
                Login
              </button>
            </div>

            {/* Technician Login */}
            <div className="flex items-center justify-center text-[14px] text-[#272757] cursor-pointer underline">
              <span>Go to Technician Login</span>
              <ArrowRight className="ml-1 w-5 h-5" />
            </div>

            {/* Footer */}
            <div className="pt-20 text-[14px] text-[#686889] text-center">
              About Us | Terms of Service | Privacy Notice
            </div>

          </form>
        </div>
      </div>

      {/* RIGHT SIDE IMAGE */}
      <div className="w-3/4 hidden sm:flex">
        <img
          src={login}
          alt="login"
          className="w-full h-full object-cover"
        />
      </div>

    </div>
  );
};

export default Login;