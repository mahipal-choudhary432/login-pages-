// components/InputField.js
import React from "react";
import { FaUser, FaLock, FaEnvelope, FaPhone, FaIdBadge } from "react-icons/fa";

const icons = {
  username: <FaUser className="input-icon" />,
  password: <FaLock className="input-icon" />,
  confirmPassword: <FaLock className="input-icon" />,
  email: <FaEnvelope className="input-icon" />,
  phone: <FaPhone className="input-icon" />,
  name: <FaIdBadge className="input-icon" />,
};

const InputField = ({ label, type, name, value, onChange, error, placeholder }) => {
  return (
    <div className="input-group">
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={error ? "error" : ""}
        autoComplete="off"
        aria-invalid={!!error}
      />
      {icons[name]}
      {error && <small className="error">{error}</small>}
    </div>
  );
};

export default InputField;
