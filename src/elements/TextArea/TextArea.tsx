import { TextareaHTMLAttributes } from "react";
import { useDraftValue } from "../../hooks/useDraftValue";

type NativeTextAreaProps = Omit<
  TextareaHTMLAttributes<HTMLTextAreaElement>,
  "value" | "defaultValue" | "onChange"
>;

export interface TextAreaProps extends NativeTextAreaProps {
  /** The saved value. */
  value: string;
  /** Saves the new text when the field loses focus, only if it changed. */
  onCommit: (value: string) => void;
}

/**
 * A multi-line text field that saves once when it loses focus, not on every
 * keystroke. Enter adds a new line; Escape reverts to the saved value. Styled
 * by the global form field styles.
 */
export function TextArea({ value, onCommit, onFocus, onBlur, onKeyDown, ...textAreaProps }: TextAreaProps) {
  const draft = useDraftValue({ value: value ?? "", onCommit, commitOnEnter: false });

  return (
    <textarea
      {...textAreaProps}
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
