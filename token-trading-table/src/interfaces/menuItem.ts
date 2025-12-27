import { ReactNode } from "react";

export interface MenuItem {
  label?: string;
  path?: string;
  permission?: string;
  icon?: ReactNode;
  content?: ReactNode;
  children?: MenuItem[];
}
