import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { NumberInput, parseNumberText } from "./NumberInput";

function getInput() {
  return screen.getByRole<HTMLInputElement>("spinbutton");
}

async function replaceAndBlur(text: string) {
  await userEvent.clear(getInput());
  if (text) await userEvent.type(getInput(), text);
  await userEvent.tab();
}

describe("parseNumberText", () => {
  it("parses whole numbers", () => {
    expect(parseNumberText("12", {})).toBe(12);
    expect(parseNumberText(" -3 ", {})).toBe(-3);
  });

  it("drops the fractional part", () => {
    expect(parseNumberText("4.9", {})).toBe(4);
  });

  it("clamps to min and max", () => {
    expect(parseNumberText("-2", { min: 0 })).toBe(0);
    expect(parseNumberText("9", { max: 5 })).toBe(5);
  });

  it("rejects text that isn't a number", () => {
    expect(parseNumberText("abc", {})).toBeNull();
  });

  it("rejects empty text unless empty is allowed", () => {
    expect(parseNumberText("", {})).toBeNull();
    expect(parseNumberText("  ", { allowEmpty: true })).toBe("empty");
  });
});

describe("NumberInput", () => {
  afterEach(() => {
    cleanup();
  });

  it("renders a number input with the saved value and limits", () => {
    render(<NumberInput id="soak" value={3} min={0} max={10} onCommit={vi.fn()} />);
    const input = getInput();

    expect(input.type).toBe("number");
    expect(input.value).toBe("3");
    expect(input.id).toBe("soak");
    expect(input.min).toBe("0");
    expect(input.max).toBe("10");
  });

  it("shows an empty field for a null value", () => {
    render(<NumberInput value={null} allowEmpty onCommit={vi.fn()} />);
    expect(getInput().value).toBe("");
  });

  it("saves the number once when editing finishes", async () => {
    const onCommit = vi.fn();
    render(<NumberInput value={3} onCommit={onCommit} />);

    await replaceAndBlur("12");

    expect(onCommit).toHaveBeenCalledTimes(1);
    expect(onCommit).toHaveBeenCalledWith(12);
  });

  it("saves on Enter", async () => {
    const onCommit = vi.fn();
    render(<NumberInput value={3} onCommit={onCommit} />);

    await userEvent.clear(getInput());
    await userEvent.type(getInput(), "7{Enter}");

    expect(onCommit).toHaveBeenCalledWith(7);
  });

  it("clamps to min and max when saving and shows the clamped value", async () => {
    const onCommit = vi.fn();
    render(<NumberInput value={3} min={0} max={5} onCommit={onCommit} />);

    await replaceAndBlur("9");

    expect(onCommit).toHaveBeenCalledWith(5);
    expect(getInput().value).toBe("5");
  });

  it("does not save when the clamped value equals the saved value", async () => {
    const onCommit = vi.fn();
    render(<NumberInput value={5} max={5} onCommit={onCommit} />);

    await replaceAndBlur("8");

    expect(onCommit).not.toHaveBeenCalled();
    expect(getInput().value).toBe("5");
  });

  it("restores the saved value when cleared", async () => {
    const onCommit = vi.fn();
    render(<NumberInput value={3} onCommit={onCommit} />);

    await replaceAndBlur("");

    expect(onCommit).not.toHaveBeenCalled();
    expect(getInput().value).toBe("3");
  });

  it("saves null when cleared and empty is allowed", async () => {
    const onCommit = vi.fn();
    render(<NumberInput value={3} allowEmpty onCommit={onCommit} />);

    await replaceAndBlur("");

    expect(onCommit).toHaveBeenCalledWith(null);
  });

  it("reverts to the saved value on Escape", async () => {
    const onCommit = vi.fn();
    render(<NumberInput value={3} onCommit={onCommit} />);

    await userEvent.clear(getInput());
    await userEvent.type(getInput(), "8{Escape}");
    await userEvent.tab();

    expect(getInput().value).toBe("3");
    expect(onCommit).not.toHaveBeenCalled();
  });
});
