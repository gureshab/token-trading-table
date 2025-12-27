export interface InputFieldConfig {
  type: string;
  id: string | number;
  name: string;
  label?: string;
  options?: string[];
  placeholder: string;
  value?: string | number;
  defaultValue?: string | number;
}
