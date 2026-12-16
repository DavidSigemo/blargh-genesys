import { cloneElement, useId, type ReactElement, type ReactNode } from "react";
import classNames from "classnames"; // keep your existing import
import styles from "./Field.module.css"; // keep your existing path

interface ControlProps {
  id?: string;
  "aria-describedby"?: string;
}

export interface FieldProps {
  name?: string;
  /** The label text. Clicking it focuses the control. */
  label: ReactNode;
  /** Exactly one control: an element input, or a native input, select, or textarea. */
  children: ReactElement<ControlProps>;
  /** Rendered beside the control, e.g. a remove button. Pass null when temporarily empty. */
  action?: ReactNode;
  /** Help text shown under the control and read out by screen readers. */
  hint?: ReactNode;
  /** Puts the control before the label on one line, for checkboxes. */
  inline?: boolean;
  /** For layout, e.g. centering. Wins over Field's own styles. */
  className?: string;
}

export function Field({ label, children, action, hint, inline = false, className }: FieldProps) {
  const generatedId = useId();
  const controlId = children.props.id ?? generatedId;
  const hintId = hint ? `${controlId}-hint` : undefined;
  const describedBy =
    [children.props["aria-describedby"], hintId].filter(Boolean).join(" ") || undefined;

  const control = cloneElement(children, { id: controlId, "aria-describedby": describedBy });

  const controlRow =
    action !== undefined ? (
      <div className={styles.fieldWithAction}>
        {control}
        {action}
      </div>
    ) : (
      control
    );

  const labelElement = (
    <label htmlFor={controlId} className={styles.label}>
      {label}
    </label>
  );

  return (
    <div className={classNames(styles.field, { [styles.inline]: inline }, className)}>
      {inline ? (
        <>
          {controlRow}
          {labelElement}
        </>
      ) : (
        <>
          {labelElement}
          {controlRow}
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