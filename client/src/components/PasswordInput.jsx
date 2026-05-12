import React, { useState } from "react";

const PasswordInput = ({
  value,
  onChange,
  placeholder = "Password",
  name = "password",
  required = true
}) => {

  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="flex items-center mt-4 w-full bg-white/5 ring-2 ring-white/10 focus-within:ring-indigo-500/60 h-12 rounded-full overflow-hidden pl-6 pr-4 gap-2 transition-all">

      {/* LOCK ICON */}
      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-white/75" strokeWidth="2">
        <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>

      {/* INPUT */}
      <input
        type={showPassword ? "text" : "password"}
        name={name}
        placeholder={placeholder}
        className="w-full bg-transparent text-white placeholder-white/60 border-none outline-none transition-all duration-300"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
      />

      {/* 👁 TOGGLE */}
      <button
        type="button"
        onClick={() => setShowPassword(prev => !prev)}
        className="group relative flex items-center justify-center w-8 h-8 rounded-full transition-all duration-300 hover:bg-white/10"
      >
        <span className="absolute inset-0 rounded-full bg-indigo-500/20 blur-md opacity-0 group-hover:opacity-100 transition-all duration-300"></span>

        <span className="relative flex items-center justify-center">

          {showPassword ? (
            <svg
              key="off"
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.8"
              className="text-white/70 group-hover:text-white transition-all duration-300 scale-90 group-hover:scale-100 rotate-[-8deg]"
            >
              <path d="M3 3l18 18" strokeLinecap="round" />
              <path d="M10.6 10.6a2 2 0 002.8 2.8" strokeLinecap="round" />
              <path d="M6.5 6.5C4 8.2 2.5 12 2.5 12s3.5 7 10 7c2.1 0 3.9-.6 5.4-1.5" strokeLinecap="round" />
              <path d="M17.5 17.5C20 15.8 21.5 12 21.5 12s-3.5-7-10-7c-1.3 0-2.5.2-3.6.6" strokeLinecap="round" />
            </svg>
          ) : (
            <svg
              key="on"
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.8"
              className="text-white/70 group-hover:text-white transition-all duration-300 scale-90 group-hover:scale-100"
            >
              <path
                d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="12" cy="12" r="2.5" />
            </svg>
          )}

        </span>
      </button>
    </div>
  );
};

export default PasswordInput;