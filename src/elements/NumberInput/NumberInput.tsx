import { InputHTMLAttributes, useContext } from "react";
import { PlayerContext } from "@/context/PlayerContext";
import { useUserActorPermission } from "@/hooks/useUser";
import { DocumentOwnershipLevelEnum } from "@/types/documentOwnershipLevel";
import { useDraftValue } from "../../hooks/useDraftValue";

type NativeInputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type" | "value" | "defaultValue" | "onChange" | "min" | "max"
>;

export interface NumberInputProps extends NativeInputProps {
  /** The saved value. Null shows an empty field. */
  value: number | null | undefined;
  /** Saves the new number when editing finishes (blur or Enter), only if it changed. */
  onCommit: (value: number | null) => void;
  min?: number;
  max?: number;
  /**
   * Let the field be cleared, saving null. Otherwise clearing it (or typing
   * something that isn't a number) restores the saved value.
   */
  allowEmpty?: boolean;
  permissionToEdit?: DocumentOwnershipLevelEnum;
}

/** Parses field text into a whole number clamped to [min, max]. Null means invalid. */
export function parseNumberText(
  text: string,
  { min, max, allowEmpty = false }: { min?: number; max?: number; allowEmpty?: boolean }
): number | null | "empty" {
  const trimmed = text.trim();
  if (trimmed === "") return allowEmpty ? "empty" : null;

  const parsed = Number(trimmed);
  if (!Number.isFinite(parsed)) return null;

  let result = Math.trunc(parsed);
  if (min !== undefined) result = Math.max(min, result);
  if (max !== undefined) result = Math.min(max, result);
  return result;
}

/**
 * A whole-number field that saves once when editing finishes, not on every
 * keystroke. Values are clamped to `min`/`max` on save. Escape reverts to the
 * saved value. Styled by the global form field styles.
 */
export function NumberInput({
  value,
  onCommit,
  min,
  max,
  allowEmpty = false,
  onFocus,
  onBlur,
  onKeyDown,
  permissionToEdit,
  ...inputProps
}: NumberInputProps) {
  const { actor } = useContext(PlayerContext) || {};
  const userPermission = useUserActorPermission({ actor: actor! });

  const draft = useDraftValue({
    // == null also covers undefined from untyped actor data
    value: value == null ? "" : String(value),
    onCommit: (text) => onCommit(text === "" ? null : Number(text)),
    normalize: (text) => {
      const parsed = parseNumberText(text, { min, max, allowEmpty });
      if (parsed === "empty") return "";
      return parsed === null ? null : String(parsed);
    },
  });

  return (
    <input
      {...inputProps}
      type="number"
      inputMode="numeric"
      min={min}
      max={max}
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
      disabled={userPermission < (permissionToEdit ?? DocumentOwnershipLevelEnum.Owner)}
    />
  );
}
