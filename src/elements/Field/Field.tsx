import { cloneElement, ReactElement, ReactNode, useId } from "react";
import classNames from "classnames";
import styles from "./Field.module.css";

interface ControlProps {
  id?: string;
  "aria-describedby"?: string;
}

export interface FieldProps {
  /** The label text. Clicking it focuses the control. */
  label: ReactNode;
  /** Exactly one control: an element input, or a native input, select, or textarea. */
  children: ReactElement<ControlProps>;
  /** Help text shown under the control and read out by screen readers. */
  hint?: ReactNode;
  /** Puts the control before the label on one line, for checkboxes. */
  inline?: boolean;
  /** For layout, e.g. centering. Wins over Field's own styles. */
  className?: string;
}

/**
 * A label linked to its control. The control gets a generated id unless it
 * already has one, so the label always focuses it and screen readers announce
 * it. A hint, if given, is linked with aria-describedby.
 */
export function Field({ label, children, hint, inline = false, className }: FieldProps) {
  const generatedId = useId();
  const controlId = children.props.id ?? generatedId;
  const hintId = hint ? `${controlId}-hint` : undefined;
  const describedBy =
    [children.props["aria-describedby"], hintId].filter(Boolean).join(" ") || undefined;

  const control = cloneElement(children, { id: controlId, "aria-describedby": describedBy });
  const labelElement = (
    <label htmlFor={controlId} className={styles.label}>
      {label}
    </label>
  );

  return (
    <div className={classNames(styles.field, { [styles.inline]: inline }, className)}>
      {inline ? (
        <>
          {control}
          {labelElement}
        </>
      ) : (
        <>
          {labelElement}
          {control}
        </>
      )}
      {hint && (
        <p id={hintId} className={styles.hint}>
          {hint}
        </p>
      )}
    </div>
  );
}
