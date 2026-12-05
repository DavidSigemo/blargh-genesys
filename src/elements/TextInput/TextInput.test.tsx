import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, cleanup, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TextInput } from "./TextInput";

function getInput() {
  return screen.getByRole<HTMLInputElement>("textbox");
}

describe("TextInput", () => {
  afterEach(() => {
    cleanup();
  });

  it("renders a text input with the saved value and native props", () => {
    render(<TextInput id="species" value="Human" onCommit={vi.fn()} placeholder="Species" />);
    const input = getInput();

    expect(input.type).toBe("text");
    expect(input.value).toBe("Human");
    expect(input.id).toBe("species");
    expect(input.placeholder).toBe("Species");
  });

  it("saves once when the field loses focus", async () => {
    const onCommit = vi.fn();
    render(<TextInput value="" onCommit={onCommit} />);

    await userEvent.type(getInput(), "Longsword");
    expect(onCommit).not.toHaveBeenCalled();

    await userEvent.tab();
    expect(onCommit).toHaveBeenCalledTimes(1);
    expect(onCommit).toHaveBeenCalledWith("Longsword");
  });

  it("saves on Enter without submitting the surrounding form", async () => {
    const onCommit = vi.fn();
    const onSubmit = vi.fn((e: { preventDefault: () => void }) => e.preventDefault());
    render(
      <form onSubmit={onSubmit}>
        <TextInput value="" onCommit={onCommit} />
      </form>
    );

    await userEvent.type(getInput(), "Axe{Enter}");

    expect(onCommit).toHaveBeenCalledWith("Axe");
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("does not save when the text is unchanged", async () => {
    const onCommit = vi.fn();
    render(<TextInput value="Human" onCommit={onCommit} />);

    await userEvent.click(getInput());
    await userEvent.tab();

    expect(onCommit).not.toHaveBeenCalled();
  });

  it("reverts to the saved value on Escape", async () => {
    const onCommit = vi.fn();
    render(<TextInput value="Human" onCommit={onCommit} />);

    await userEvent.type(getInput(), "oid{Escape}");
    expect(getInput().value).toBe("Human");

    await userEvent.tab();
    expect(onCommit).not.toHaveBeenCalled();
  });

  it("saves and shows the normalized text", async () => {
    const onCommit = vi.fn();
    render(<TextInput value="" onCommit={onCommit} normalize={(text) => text.trim()} />);

    await userEvent.type(getInput(), "  Elf  ");
    await userEvent.tab();

    expect(onCommit).toHaveBeenCalledWith("Elf");
    expect(getInput().value).toBe("Elf");
  });

  it("restores the saved value when normalize rejects the text", async () => {
    const onCommit = vi.fn();
    render(<TextInput value="Human" onCommit={onCommit} normalize={() => null} />);

    await userEvent.type(getInput(), "???");
    await userEvent.tab();

    expect(onCommit).not.toHaveBeenCalled();
    expect(getInput().value).toBe("Human");
  });

  it("still calls the caller's focus, blur and keydown handlers", () => {
    const onFocus = vi.fn();
    const onBlur = vi.fn();
    const onKeyDown = vi.fn();
    render(<TextInput value="" onCommit={vi.fn()} onFocus={onFocus} onBlur={onBlur} onKeyDown={onKeyDown} />);

    fireEvent.focus(getInput());
    fireEvent.keyDown(getInput(), { key: "a" });
    fireEvent.blur(getInput());

    expect(onFocus).toHaveBeenCalledTimes(1);
    expect(onKeyDown).toHaveBeenCalledTimes(1);
    expect(onBlur).toHaveBeenCalledTimes(1);
  });
});
