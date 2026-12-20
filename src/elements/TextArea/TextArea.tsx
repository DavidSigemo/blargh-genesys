import { TextareaHTMLAttributes, useRef, useEffect, useContext } from "react";
import { PlayerContext } from "@/context/PlayerContext";
import { useUserActorPermission } from "@/hooks/useUser";
import { DocumentOwnershipLevelEnum } from "@/types/documentOwnershipLevel";

type NativeTextAreaProps = Omit<
  TextareaHTMLAttributes<HTMLTextAreaElement>,
  "value" | "defaultValue" | "onChange"
>;

export interface TextAreaProps extends NativeTextAreaProps {
  /** The current value. Parent manages this state. */
  value: string;
  /** Called when user types. Parent is responsible for updating the value prop. */
  onChange: (value: string) => void;
  /** Saves the text when the field loses focus, only if it changed. */
  onCommit?: (value: string) => void;
  /** Change this to trigger a save. Useful for manual save buttons. */
  commitTrigger?: unknown;
  permissionToEdit?: DocumentOwnershipLevelEnum;
}

/**
 * A multi-line text field that is fully controlled by the parent.
 * Saves once when it loses focus (not on Enter). Escape clears the value.
 *
 * ```tsx
 * const [draft, setDraft] = useState("initial");
 * <TextArea
 *   value={draft}
 *   onChange={setDraft}
 *   onCommit={handleSave}
 * />
 * ```
 */
export function TextArea({
  value,
  onChange,
  onCommit,
  commitTrigger,
  onFocus,
  onBlur,
  onKeyDown,
  permissionToEdit,
  ...textAreaProps
}: TextAreaProps) {
  const { actor } = useContext(PlayerContext) || {};
  const userPermission = useUserActorPermission({ actor: actor! });
  const prevTriggerRef = useRef(commitTrigger);

  const handleCommit = (text: string) => {
    onCommit?.(text);
  };

  // Trigger manual save when commitTrigger changes
  useEffect(() => {
    if (prevTriggerRef.current !== commitTrigger && commitTrigger !== undefined) {
      prevTriggerRef.current = commitTrigger;
      handleCommit(value);
    }
  });

  return (
    <textarea
      {...textAreaProps}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      onFocus={(event) => {
        onFocus?.(event);
      }}
      onBlur={(event) => {
        handleCommit(value);
        onBlur?.(event);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          onChange("");
        }
        onKeyDown?.(event);
      }}
      disabled={userPermission < (permissionToEdit ?? DocumentOwnershipLevelEnum.Owner)}
    />
  );
}
