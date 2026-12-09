import React from "react";
export default function FormField({ name, label, error, children }) {
  return (
    <div className="spa-field">
      <label htmlFor={name}>{label}</label>
      {children}
      {error && (
        <p id={name + "-error"} className="spa-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
