import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { TextArea } from "./TextArea";

function getTextArea() {
  return screen.getByRole<HTMLTextAreaElement>("textbox");
}

describe("TextArea", () => {
  afterEach(() => {
    cleanup();
  });

  it("renders a textarea with the value and native props", () => {
    const TestComponent = () => {
      const [value, setValue] = useState("Brave");
      return <TextArea value={value} onChange={setValue} onCommit={vi.fn()} rows={4} placeholder="Describe" />;
    };
    render(<TestComponent />);

    expect(getTextArea().tagName).toBe("TEXTAREA");
    expect(getTextArea().value).toBe("Brave");
    expect(getTextArea().rows).toBe(4);
  });

  it("adds a new line on Enter instead of saving", async () => {
    const onCommit = vi.fn();
    const TestComponent = () => {
      const [value, setValue] = useState("");
      return <TextArea value={value} onChange={setValue} onCommit={onCommit} />;
    };
    render(<TestComponent />);

    await userEvent.type(getTextArea(), "Line one{Enter}Line two");

    expect(onCommit).not.toHaveBeenCalled();
    expect(getTextArea().value).toBe("Line one\nLine two");
  });

  it("saves once when the field loses focus", async () => {
    const onCommit = vi.fn();
    const TestComponent = () => {
      const [value, setValue] = useState("");
      return <TextArea value={value} onChange={setValue} onCommit={onCommit} />;
    };
    render(<TestComponent />);

    await userEvent.type(getTextArea(), "Line one{Enter}Line two");
    await userEvent.tab();

    expect(onCommit).toHaveBeenCalledTimes(1);
    expect(onCommit).toHaveBeenCalledWith("Line one\nLine two");
  });

  it("reverts to empty on Escape", async () => {
    const onCommit = vi.fn();
    const TestComponent = () => {
      const [value, setValue] = useState("Brave");
      return <TextArea value={value} onChange={setValue} onCommit={onCommit} />;
    };
    render(<TestComponent />);

    await userEvent.type(getTextArea(), " and foolish{Escape}");

    // Escape clears the value via onChange
    expect(getTextArea().value).toBe("");

    // Then blur/tab saves the empty value
    await userEvent.tab();
    expect(onCommit).toHaveBeenCalledWith("");
  });
});
