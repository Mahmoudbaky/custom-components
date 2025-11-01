import React from "react";
import type { AlertProps, AlertType } from "../types";
import { CheckCircle, XCircle, AlertCircle, Info, X } from "lucide-react";

const Alert: React.FC<AlertProps> = ({
  type = "info",
  title,
  message,
  dismissible = true,
  onDismiss,
  className = "",
}) => {
  interface AlertConfig {
    bg: string;
    text: string;
    icon: React.ComponentType<{ size?: number; className?: string }>;
    iconColor: string;
  }

  const types: Record<AlertType, AlertConfig> = {
    success: {
      bg: "bg-green-50 border-green-200",
      text: "text-green-800",
      icon: CheckCircle,
      iconColor: "text-green-600",
    },
    error: {
      bg: "bg-red-50 border-red-200",
      text: "text-red-800",
      icon: XCircle,
      iconColor: "text-red-600",
    },
    warning: {
      bg: "bg-yellow-50 border-yellow-200",
      text: "text-yellow-800",
      icon: AlertCircle,
      iconColor: "text-yellow-600",
    },
    info: {
      bg: "bg-blue-50 border-blue-200",
      text: "text-blue-800",
      icon: Info,
      iconColor: "text-blue-600",
    },
  };

  const config = types[type];
  const Icon = config.icon;

  return (
    <div
      className={`border rounded-lg p-4 ${config.bg} ${className} flex items-start gap-3`}
    >
      <Icon className={config.iconColor} size={24} />
      <div className="flex-1">
        {title && (
          <h4 className={`font-semibold ${config.text} mb-1`}>{title}</h4>
        )}
        <p className={config.text}>{message}</p>
      </div>
      {dismissible && onDismiss && (
        <button
          onClick={onDismiss}
          className={`${config.text} hover:opacity-70 transition-opacity`}
        >
          <X size={20} />
        </button>
      )}
    </div>
  );
};

export default Alert;
