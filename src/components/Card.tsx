import React from "react";
import type { CardProps, CardVariant } from "@/types";

const Card: React.FC<CardProps> = ({
  title,
  subtitle,
  image,
  content,
  footer,
  variant = "default",
  className = "",
}) => {
  const variants: Record<CardVariant, string> = {
    default: "bg-white border border-gray-200",
    elevated: "bg-white shadow-lg",
    outlined: "bg-white border-2 border-blue-500",
  };

  return (
    <div
      className={`rounded-lg overflow-hidden transition-all duration-200 hover:shadow-xl ${variants[variant]} ${className}`}
    >
      {image && (
        <div className="w-full h-48 overflow-hidden">
          <img
            src={image}
            alt={title || "Card image"}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      <div className="p-6">
        {title && (
          <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
        )}
        {subtitle && <p className="text-sm text-gray-500 mb-4">{subtitle}</p>}
        {content && <div className="text-gray-700">{content}</div>}
      </div>
      {footer && (
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
          {footer}
        </div>
      )}
    </div>
  );
};

export default Card;
