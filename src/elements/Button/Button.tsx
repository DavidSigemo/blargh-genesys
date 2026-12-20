import { ButtonHTMLAttributes, useContext } from "react";
import { DocumentOwnershipLevelEnum } from "@/types/documentOwnershipLevel";
import classNames from "classnames";
import styles from "./Button.module.css";
import { PlayerContext } from "@/context/PlayerContext";
import { useUserActorPermission } from "@/hooks/useUser";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type"> {
  /**
   * `primary` is yellow with black text, for the main action in an area.
   * `secondary` is gray with light text, for everything else.
   * `ghost` is transparent until hovered, for tabs and low-emphasis actions.
   */
  variant?: ButtonVariant;
  /** `sm` is 24px tall, `md` matches form field height, `lg` is 36px. */
  size?: ButtonSize;
  /** Makes the button square, for icon or symbol buttons like `+` and `✕`. */
  square?: boolean;
  permissionToEdit?: DocumentOwnershipLevelEnum;
}

/**
 * The standard button. Always renders `type="button"` so it never submits
 * the Foundry sheet form it sits in.
 */
export function Button({
  variant = "secondary",
  size = "md",
  square = false,
  className,
  children,
  permissionToEdit,
  ...buttonProps
}: ButtonProps) {
  const { actor } = useContext(PlayerContext) || {};
  const userPermission = useUserActorPermission({ actor: actor! });

  return (
    <button
      {...buttonProps}
      type="button"
      className={classNames(
        styles.button,
        styles[variant],
        styles[size],
        { [styles.square]: square },
        className
      )}
      disabled={buttonProps.disabled || userPermission < (permissionToEdit ?? DocumentOwnershipLevelEnum.Owner)}
    >
      {children}
    </button>
  );
}
