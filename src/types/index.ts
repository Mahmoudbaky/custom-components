import type { ReactNode, MouseEvent, ChangeEvent } from "react";

// Types and Interfaces
export type ButtonVariant =
  | "primary"
  | "secondary"
  | "success"
  | "danger"
  | "outline";
export type ButtonSize = "sm" | "md" | "lg";
export type IconPosition = "left" | "right";
export type CardVariant = "default" | "elevated" | "outlined";
export type ModalSize = "sm" | "md" | "lg" | "xl";
export type AlertType = "success" | "error" | "warning" | "info";

export interface ButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: React.ComponentType<{ size?: number }>;
  iconPosition?: IconPosition;
  disabled?: boolean;
  onClick?: (e: MouseEvent<HTMLButtonElement>) => void;
  className?: string;
}

export interface InputFieldProps {
  label?: string;
  type?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  success?: boolean;
  required?: boolean;
  disabled?: boolean;
  className?: string;
}

export interface CardProps {
  title?: string;
  subtitle?: string;
  image?: string;
  content?: ReactNode;
  footer?: ReactNode;
  variant?: CardVariant;
  className?: string;
}

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
  size?: ModalSize;
}

export interface AlertProps {
  type?: AlertType;
  title?: string;
  message: string;
  dismissible?: boolean;
  onDismiss?: () => void;
  className?: string;
}
