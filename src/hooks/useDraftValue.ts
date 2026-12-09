import { useLayoutEffect, useRef, useState, useEffect, KeyboardEvent } from "react";

export interface UseDraftValueOptions {
  /** The saved value, as text. */
  value: string;
  /** Saves the edited text. Called only when it differs from `value`. */
  onCommit: (text: string) => void;
  /**
   * Cleans up the text before saving, e.g. trimming or clamping a number.
   * Return null to reject the edit and put the saved value back.
   */
  normalize?: (text: string) => string | null;
  /** Save automatically on blur and Enter. Default true. Set to false for manual save only. */
  autoSave?: boolean;
  /** Change this to trigger a manual save when autoSave is false. */
  commitTrigger?: unknown;
}

export interface DraftValueBindings {
  value: string;
  onChange: (event: { target: { value: string } }) => void;
  onFocus: () => void;
  onBlur: () => void;
  onKeyDown: (event: KeyboardEvent<HTMLElement>) => void;
}

/**
 * Lets a field be edited freely and saves once when editing finishes, instead
 * of writing to the actor on every keystroke.
 *
 * - Saves on blur and Enter (if `autoSave`), and if the field unmounts
 *   mid-edit (e.g. the sheet is closed with Escape, which fires no blur).
 * - Escape reverts to the saved value.
 * - Outside changes to `value` show up immediately, except while the field is
 *   focused, so another user's update never overwrites what you're typing.
 * - When `autoSave` is false, change `commitTrigger` to manually save.
 *
 * Spread the returned bindings onto an input, textarea, or select.
 */
export function useDraftValue({
  value,
  onCommit,
  normalize,
  autoSave = true,
  commitTrigger,
}: UseDraftValueOptions): DraftValueBindings {
  const [draft, setDraft] = useState(value);
  const [editing, setEditing] = useState(false);
  const [prevValue, setPrevValue] = useState(value);

  // Adopt outside changes while the field isn't being edited
  if (value !== prevValue) {
    setPrevValue(value);
    if (!editing) setDraft(value);
  }

  const commit = () => {
    const text = normalize ? normalize(draft) : draft;
    if (text === null) {
      setDraft(value);
      return;
    }
    if (text !== draft) setDraft(text);
    if (text !== value) onCommit(text);
  };

  // The unmount cleanup below needs the latest state, not the first render's
  const latest = useRef({ editing, commit });
  useLayoutEffect(() => {
    latest.current = { editing, commit };
  });

  useLayoutEffect(
    () => () => {
      if (latest.current.editing) latest.current.commit();
    },
    []
  );

  const prevTriggerRef = useRef<unknown>(commitTrigger);

  // Manual commit trigger - run after every render to check if trigger changed via ref
  useEffect(() => {
    if (!autoSave && prevTriggerRef.current !== commitTrigger && commitTrigger !== undefined) {
      prevTriggerRef.current = commitTrigger;
      latest.current.commit();
    }
  });

  return {
    value: draft,
    onChange: (event) => setDraft(event.target.value),
    onFocus: () => setEditing(true),
    onBlur: () => {
      setEditing(false);
      if (autoSave) commit();
    },
    onKeyDown: (event) => {
      if (event.key === "Enter" && autoSave) {
        // Also stops the browser from submitting the sheet form
        event.preventDefault();
        commit();
      } else if (event.key === "Escape") {
        setDraft(value);
      }
    },
  };
}
