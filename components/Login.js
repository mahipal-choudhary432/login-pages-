// components/Login.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import InputField from "./InputField";

const Login = () => {
  const [form, setForm] = useState({ username: "", password: "" });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validate = () => {
    let tempErrors = {};
    if (!form.username.trim()) tempErrors.username = "Username is required";
    if (!form.password.trim()) tempErrors.password = "Password is required";
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (validate()) {
      alert("Login Successful");
      setForm({ username: "", password: "" });
    }
  };

  return (
    <div className="container">
      <h2>Login</h2>
      <p className="subtitle">Sign in to continue</p>
      <form onSubmit={handleSubmit} noValidate>
        <InputField
          label="USERNAME"
          type="text"
          name="username"
          value={form.username}
          onChange={handleChange}
          error={errors.username}
          placeholder="Enter username"
        />
        <InputField
          label="NEW PASSWORD"
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          error={errors.password}
          placeholder="Enter password"
        />
        <button type="submit" className="btn">LOGIN</button>
      </form>
      <p className="redirect-text">
        Don't have Account?{" "}
        <span className="link-text" onClick={() => navigate("/signup")}>SignUp</span>
      </p>
    </div>
  );
};

export default Login;
