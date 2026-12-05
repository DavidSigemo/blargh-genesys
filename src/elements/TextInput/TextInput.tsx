import { InputHTMLAttributes } from "react";
import { useDraftValue } from "../../hooks/useDraftValue";

type NativeInputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type" | "value" | "defaultValue" | "onChange"
>;

export interface TextInputProps extends NativeInputProps {
  /** The saved value. */
  value: string;
  /** Saves the new text when editing finishes (blur or Enter), only if it changed. */
  onCommit: (value: string) => void;
  /** Cleans up the text before saving. Return null to reject it and restore the saved value. */
  normalize?: (value: string) => string | null;
}

/**
 * A single-line text field that saves once when editing finishes, not on every
 * keystroke. Escape reverts to the saved value. Styled by the global form field
 * styles.
 */
export function TextInput({ value, onCommit, normalize, onFocus, onBlur, onKeyDown, ...inputProps }: TextInputProps) {
  const draft = useDraftValue({ value: value ?? "", onCommit, normalize });

  return (
    <input
      {...inputProps}
      type="text"
      value={draft.value}
      onChange={draft.onChange}
      onFocus={(event) => {
        draft.onFocus();
        onFocus?.(event);
      }}
      onBlur={(event) => {
        draft.onBlur();
        onBlur?.(event);
      }}
      onKeyDown={(event) => {
        draft.onKeyDown(event);
        onKeyDown?.(event);
      }}
    />
  );
}
