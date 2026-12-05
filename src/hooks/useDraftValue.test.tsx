import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { useDraftValue, UseDraftValueOptions } from "./useDraftValue";

function Field(props: UseDraftValueOptions) {
  const bindings = useDraftValue(props);
  return <input aria-label="field" {...bindings} />;
}

describe("useDraftValue", () => {
  afterEach(() => {
    cleanup();
  });

  it("does not save while typing", async () => {
    const onCommit = vi.fn();
    render(<Field value="Kara" onCommit={onCommit} />);

    await userEvent.type(screen.getByLabelText("field"), " the Bold");

    expect(screen.getByLabelText<HTMLInputElement>("field").value).toBe("Kara the Bold");
    expect(onCommit).not.toHaveBeenCalled();
  });

  it("saves once on blur", async () => {
    const onCommit = vi.fn();
    render(<Field value="Kara" onCommit={onCommit} />);

    await userEvent.type(screen.getByLabelText("field"), "!");
    await userEvent.tab();

    expect(onCommit).toHaveBeenCalledTimes(1);
    expect(onCommit).toHaveBeenCalledWith("Kara!");
  });

  it("shows outside changes when the field isn't focused", () => {
    const { rerender } = render(<Field value="Kara" onCommit={vi.fn()} />);

    rerender(<Field value="Renamed by GM" onCommit={vi.fn()} />);

    expect(screen.getByLabelText<HTMLInputElement>("field").value).toBe("Renamed by GM");
  });

  it("keeps what you're typing when an outside change arrives mid-edit", async () => {
    const onCommit = vi.fn();
    const { rerender } = render(<Field value="Kara" onCommit={onCommit} />);
    await userEvent.type(screen.getByLabelText("field"), "!");

    rerender(<Field value="Renamed by GM" onCommit={onCommit} />);

    expect(screen.getByLabelText<HTMLInputElement>("field").value).toBe("Kara!");
    await userEvent.tab();
    expect(onCommit).toHaveBeenCalledWith("Kara!");
  });

  it("shows the latest outside value after a mid-edit change is reverted with Escape", async () => {
    const { rerender } = render(<Field value="Kara" onCommit={vi.fn()} />);
    await userEvent.type(screen.getByLabelText("field"), "!");
    rerender(<Field value="Renamed by GM" onCommit={vi.fn()} />);

    await userEvent.keyboard("{Escape}");

    expect(screen.getByLabelText<HTMLInputElement>("field").value).toBe("Renamed by GM");
  });

  it("saves an unfinished edit when the field unmounts", async () => {
    const onCommit = vi.fn();
    function Toggle() {
      const [shown, setShown] = useState(true);
      return (
        <>
          {shown && <Field value="Kara" onCommit={onCommit} />}
          <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => setShown(false)}>
            hide
          </button>
        </>
      );
    }
    render(<Toggle />);
    await userEvent.type(screen.getByLabelText("field"), "!");

    // The button keeps focus in the field, like closing the sheet with Escape
    await userEvent.click(screen.getByText("hide"));

    expect(screen.queryByLabelText("field")).toBeNull();
    expect(onCommit).toHaveBeenCalledTimes(1);
    expect(onCommit).toHaveBeenCalledWith("Kara!");
  });

  it("does not save on unmount when nothing was being edited", () => {
    const onCommit = vi.fn();
    const { unmount } = render(<Field value="Kara" onCommit={onCommit} />);

    unmount();

    expect(onCommit).not.toHaveBeenCalled();
  });

  it("uses the latest onCommit when saving", async () => {
    const first = vi.fn();
    const second = vi.fn();
    const { rerender } = render(<Field value="Kara" onCommit={first} />);
    await userEvent.type(screen.getByLabelText("field"), "!");

    rerender(<Field value="Kara" onCommit={second} />);
    await userEvent.tab();

    expect(first).not.toHaveBeenCalled();
    expect(second).toHaveBeenCalledWith("Kara!");
  });
});
