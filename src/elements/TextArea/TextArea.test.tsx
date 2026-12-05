import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TextArea } from "./TextArea";

function getTextArea() {
  return screen.getByRole<HTMLTextAreaElement>("textbox");
}

describe("TextArea", () => {
  afterEach(() => {
    cleanup();
  });

  it("renders a textarea with the saved value and native props", () => {
    render(<TextArea value="Brave" onCommit={vi.fn()} rows={4} placeholder="Describe" />);

    expect(getTextArea().tagName).toBe("TEXTAREA");
    expect(getTextArea().value).toBe("Brave");
    expect(getTextArea().rows).toBe(4);
  });

  it("adds a new line on Enter instead of saving", async () => {
    const onCommit = vi.fn();
    render(<TextArea value="" onCommit={onCommit} />);

    await userEvent.type(getTextArea(), "Line one{Enter}Line two");

    expect(onCommit).not.toHaveBeenCalled();
    expect(getTextArea().value).toBe("Line one\nLine two");
  });

  it("saves once when the field loses focus", async () => {
    const onCommit = vi.fn();
    render(<TextArea value="" onCommit={onCommit} />);

    await userEvent.type(getTextArea(), "Line one{Enter}Line two");
    await userEvent.tab();

    expect(onCommit).toHaveBeenCalledTimes(1);
    expect(onCommit).toHaveBeenCalledWith("Line one\nLine two");
  });

  it("reverts to the saved value on Escape", async () => {
    const onCommit = vi.fn();
    render(<TextArea value="Brave" onCommit={onCommit} />);

    await userEvent.type(getTextArea(), " and foolish{Escape}");
    await userEvent.tab();

    expect(getTextArea().value).toBe("Brave");
    expect(onCommit).not.toHaveBeenCalled();
  });
});
