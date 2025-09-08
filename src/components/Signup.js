// components/Signup.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import InputField from "./InputField";

const Signup = () => {
  const [form, setForm] = useState({
    name: "",
    username: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const nameRegex = /^[A-Za-z\s]+$/;
  const usernamePasswordRegex = /^[a-zA-Z0-9!@#$%^&*()_+=[\]{}|\\;:'",.<>?/`~-]+$/;
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const phoneRegex = /^\+[0-9]{1,3}[0-9]{7,14}$/;

  const validate = () => {
    let tempErrors = {};

    if (!form.name.trim()) tempErrors.name = "Name is required";
    else if (!nameRegex.test(form.name.trim())) tempErrors.name = "Only alphabets allowed";

    if (!form.username.trim()) tempErrors.username = "Username is required";
    else if (!usernamePasswordRegex.test(form.username.trim()))
      tempErrors.username = "Alphanumeric and special characters only";

    if (!form.email.trim()) tempErrors.email = "Email is required";
    else if (!emailRegex.test(form.email.trim())) tempErrors.email = "Invalid email format";

    if (!form.phone.trim()) tempErrors.phone = "Phone number is required";
    else if (!phoneRegex.test(form.phone.trim()))
      tempErrors.phone = "Phone must include country code e.g. +1234567890";

    if (!form.password.trim()) tempErrors.password = "Password is required";
    else if (!usernamePasswordRegex.test(form.password.trim()))
      tempErrors.password = "Alphanumeric and special chars only";
    else if (form.password === form.username)
      tempErrors.password = "Password cannot be same as username";

    if (!form.confirmPassword.trim()) tempErrors.confirmPassword = "Please confirm password";
    else if (form.password !== form.confirmPassword)
      tempErrors.confirmPassword = "Passwords do not match";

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
      alert("Sign-Up Successful");
      setForm({
        name: "",
        username: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
      });
      navigate("/login");
    }
  };

  return (
    <div className="container">
      <h2>Create new Account</h2>
      <form onSubmit={handleSubmit} noValidate>
        <InputField
          label="NAME"
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          error={errors.name}
          placeholder="Enter full name"
        />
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
          label="EMAIL"
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          error={errors.email}
          placeholder="Enter email"
        />
        <InputField
          label="PHONE NO."
          type="tel"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          error={errors.phone}
          placeholder="e.g. +1234567890"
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
        <InputField
          label="CONFIRM NEW PASSWORD"
          type="password"
          name="confirmPassword"
          value={form.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
          placeholder="Confirm password"
        />
        <button type="submit" className="btn">SIGN UP</button>
      </form>
    </div>
  );
};

export default Signup;
