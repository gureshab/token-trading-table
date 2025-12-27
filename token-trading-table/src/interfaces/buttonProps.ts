import { MouseEventHandler, ReactNode } from "react";

export interface ButtonProps {
  label?: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  htmlType?: "button" | "submit" | "reset";
  variant?: "default" | "link" | "text" | "ghost";
  disabled?: boolean;
  className?: string;
  icon?: ReactNode;
  redirectUrl?: string;
}
