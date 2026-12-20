import { DocumentOwnershipLevelEnum } from "@/types/documentOwnershipLevel";
import { PlayerContext } from "@/context/PlayerContext";
import { useUserActorPermission } from "@/hooks/useUser";
import { SelectHTMLAttributes, useContext } from "react";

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
  permissionToEdit?: DocumentOwnershipLevelEnum;
}

/**
 * A dropdown that saves as soon as a new option is chosen (one choice is one
 * change, so there's nothing to batch). Styled by the global form field styles.
 */
export function Select({ value, onCommit, options, permissionToEdit, ...selectProps }: SelectProps) {
  const { actor } = useContext(PlayerContext) || {};
  const userPermission = useUserActorPermission({ actor: actor! });
  return (
    <select
      {...selectProps}
      value={value}
      onChange={(event) => {
        if (event.target.value !== value) onCommit(event.target.value);
      }}
      disabled={userPermission < (permissionToEdit ?? DocumentOwnershipLevelEnum.Owner)}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
