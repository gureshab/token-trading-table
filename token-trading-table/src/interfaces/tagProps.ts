export interface TagProps {
  label: string;
  clickable?: boolean;
  onClick?: () => void;
  removable?: boolean;
  onRemove?: () => void;
  color?: "gray" | "green" | "blue" | "purple" | "red" | "teal";
}
