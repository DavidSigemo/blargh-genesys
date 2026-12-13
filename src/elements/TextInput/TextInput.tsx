import { ActorContext } from "@/context/ActorContext";
import { useUserActorPermission } from "@/hooks/useUser";
import { DocumentOwnershipLevelEnum } from "@/types/documentOwnershipLevel";
import { InputHTMLAttributes, useContext, useEffect, useRef } from "react";

type NativeInputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type" | "value" | "defaultValue" | "onChange" | "autoSave"
>;

export interface TextInputProps extends NativeInputProps {
  /** The current input value. Parent manages this state. */
  value: string;
  /** Called when user types. Parent is responsible for updating the value prop. */
  onChange: (value: string) => void;
  /** Called on blur or Enter. */
  onCommit?: (value: string) => void;
  /** Cleans up the text before saving. Return null to reject it and restore the saved value. */
  normalize?: (value: string) => string | null;
  /** Change this to trigger a save. Useful for manual save buttons in edit mode. */
  commitTrigger?: unknown;
  permissionToEdit?: DocumentOwnershipLevelEnum;
}

/**
 * A pure, controlled text input. Parent manages all state.
 *
 * ```tsx
 * const [draft, setDraft] = useState("initial");
 * <TextInput
 *   value={draft}
 *   onChange={setDraft}
 *   onCommit={handleSave}
 * />
 * ```
 *
 * With manual save trigger:
 * ```tsx
 * const [trigger, setTrigger] = useState(0);
 * <TextInput
 *   value={draft}
 *   onChange={setDraft}
 *   onCommit={handleSave}
 *   commitTrigger={trigger}
 * />
 * <Button onClick={() => setTrigger(prev => prev + 1)}>Save</Button>
 * ```
 */
export function TextInput({
  value,
  onChange,
  onCommit,
  normalize,
  commitTrigger,
  onBlur,
  onKeyDown,
  permissionToEdit,
  ...inputProps
}: TextInputProps) {
  const prevTriggerRef = useRef(commitTrigger);
  const { actor } = useContext(ActorContext) || {};
  const userPermission = useUserActorPermission({actor: actor!});
  
  const handleCommit = (text: string) => {
    const normalized = normalize ? normalize(text) : text;
    if (normalized === null) {
      return;
    }
    onCommit?.(normalized);
  };

  // Trigger manual save when commitTrigger changes
  useEffect(() => {
    if (prevTriggerRef.current !== commitTrigger && commitTrigger !== undefined) {
      prevTriggerRef.current = commitTrigger;
      handleCommit(value);
    }
  });

  return (
    <input
      {...inputProps}
      type="text"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      onBlur={(event) => {
        handleCommit(value);
        onBlur?.(event);
      }}
      onKeyDown={(event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          handleCommit(value);
        } else if (event.key === "Escape") {
          onChange("");
        }
        onKeyDown?.(event);
      }}
      disabled={userPermission < (permissionToEdit ?? DocumentOwnershipLevelEnum.Owner)}
    />
  );
}
