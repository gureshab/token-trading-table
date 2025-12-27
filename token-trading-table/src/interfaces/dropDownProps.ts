export interface DropdownProps {
  label: string;
  options: string[];
  onSelect: (value: string) => void;
  selected?: string;
}
