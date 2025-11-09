import { Select } from "antd";

interface SelectInputProps {
  placeholder?: string;
  options?: any[];
  onChange?: (value: any) => void;
  value?: any;
  mode?: "multiple" | "tags" | undefined;
  className?: string;
}

const SelectInput = ({
  placeholder,
  options,
  onChange,
  value,
  mode,
  className,
}: SelectInputProps) => {
  return (
    <Select
      placeholder={placeholder}
      options={options}
      onChange={onChange}
      value={value}
      className={`App-select-input ${className && className}`}
      mode={mode}
    />
  );
};

export default SelectInput;
