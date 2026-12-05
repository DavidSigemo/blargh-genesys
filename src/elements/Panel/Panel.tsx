import { HTMLAttributes, ReactNode, useId } from "react";
import classNames from "classnames";
import styles from "./Panel.module.css";

export interface PanelProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** Heading shown at the top of the panel. */
  title?: ReactNode;
  /**
   * 2 for a section heading (larger, gold, underlined).
   * 3 for a sub-panel heading (smaller, muted), e.g. inside a section.
   */
  level?: 2 | 3;
  /** Controls shown on the right of the header, such as add/remove buttons. */
  actions?: ReactNode;
  /** `inset` is a lighter box for panels nested inside another panel. */
  variant?: "default" | "inset";
  /** For laying out the content, e.g. a grid. */
  bodyClassName?: string;
  children: ReactNode;
}

/**
 * A boxed section with an optional heading and header actions. The section is
 * labelled by its heading for screen readers.
 */
export function Panel({
  title,
  level = 2,
  actions,
  variant = "default",
  className,
  bodyClassName,
  children,
  ...sectionProps
}: PanelProps) {
  const titleId = useId();
  const Heading = level === 2 ? "h2" : "h3";
  const hasHeader = title !== undefined || actions !== undefined;

  return (
    <section
      aria-labelledby={title !== undefined ? titleId : undefined}
      {...sectionProps}
      className={classNames(styles.panel, styles[variant], className)}
    >
      {hasHeader && (
        <div className={classNames(styles.header, styles[`level${level}`])}>
          {title !== undefined && (
            <Heading id={titleId} className={styles.title}>
              {title}
            </Heading>
          )}
          {actions && <div className={styles.actions}>{actions}</div>}
        </div>
      )}
      <div className={classNames(styles.body, bodyClassName)}>{children}</div>
    </section>
  );
}
