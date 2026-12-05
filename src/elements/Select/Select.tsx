import { SelectHTMLAttributes } from "react";

type NativeSelectProps = Omit<
  SelectHTMLAttributes<HTMLSelectElement>,
  "value" | "defaultValue" | "onChange" | "multiple"
>;

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps extends NativeSelectProps {
  /** The saved value. */
  value: string;
  /** Saves the chosen value as soon as it changes. */
  onCommit: (value: string) => void;
  options: SelectOption[];
}

/**
 * A dropdown that saves as soon as a new option is chosen (one choice is one
 * change, so there's nothing to batch). Styled by the global form field styles.
 */
export function Select({ value, onCommit, options, ...selectProps }: SelectProps) {
  return (
    <select
      {...selectProps}
      value={value}
      onChange={(event) => {
        if (event.target.value !== value) onCommit(event.target.value);
      }}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
