import React from "react";
import type { InputFieldProps } from "../types";
import { CheckCircle, XCircle } from "lucide-react";

const InputField: React.FC<InputFieldProps> = ({
  label,
  type = "text",
  placeholder = "",
  value,
  onChange,
  error = "",
  success = false,
  required = false,
  disabled = false,
  className = "",
}) => {
  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <div className="relative">
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          className={`w-full px-4 py-2 border rounded-lg transition-all duration-200 outline-none
            ${
              error
                ? "border-red-500 focus:ring-2 focus:ring-red-200"
                : success
                ? "border-green-500 focus:ring-2 focus:ring-green-200"
                : "border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            }
            ${disabled ? "bg-gray-100 cursor-not-allowed" : "bg-white"}
          `}
        />
        {success && !error && (
          <CheckCircle
            className="absolute right-3 top-1/2 -translate-y-1/2 text-green-500"
            size={20}
          />
        )}
        {error && (
          <XCircle
            className="absolute right-3 top-1/2 -translate-y-1/2 text-red-500"
            size={20}
          />
        )}
      </div>
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
      {success && !error && (
        <p className="text-green-500 text-sm mt-1">Looks good!</p>
      )}
    </div>
  );
};

export default InputField;
