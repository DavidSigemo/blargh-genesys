import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, cleanup, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { TextInput } from "./TextInput";

function getInput() {
  return screen.getByRole<HTMLInputElement>("textbox");
}

describe("TextInput", () => {
  afterEach(() => {
    cleanup();
  });

  it("renders a text input with the value and native props", () => {
    const TestComponent = () => {
      const [value, setValue] = useState("Human");
      return (
        <TextInput
          id="species"
          value={value}
          onChange={setValue}
          onCommit={vi.fn()}
          placeholder="Species"
        />
      );
    };
    render(<TestComponent />);
    const input = getInput();

    expect(input.type).toBe("text");
    expect(input.value).toBe("Human");
    expect(input.id).toBe("species");
    expect(input.placeholder).toBe("Species");
  });

  it("saves once when the field loses focus", async () => {
    const onCommit = vi.fn();
    const TestComponent = () => {
      const [value, setValue] = useState("");
      return <TextInput value={value} onChange={setValue} onCommit={onCommit} />;
    };
    render(<TestComponent />);

    await userEvent.type(getInput(), "Longsword");
    expect(onCommit).not.toHaveBeenCalled();

    await userEvent.tab();
    expect(onCommit).toHaveBeenCalledTimes(1);
    expect(onCommit).toHaveBeenCalledWith("Longsword");
  });

  it("saves on Enter without submitting the surrounding form", async () => {
    const onCommit = vi.fn();
    const onSubmit = vi.fn((e: { preventDefault: () => void }) => e.preventDefault());
    const TestComponent = () => {
      const [value, setValue] = useState("");
      return (
        <form onSubmit={onSubmit}>
          <TextInput value={value} onChange={setValue} onCommit={onCommit} />
        </form>
      );
    };
    render(<TestComponent />);

    await userEvent.type(getInput(), "Axe{Enter}");

    expect(onCommit).toHaveBeenCalledWith("Axe");
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("saves and applies normalized text", async () => {
    const onCommit = vi.fn();
    const TestComponent = () => {
      const [value, setValue] = useState("");
      return (
        <TextInput
          value={value}
          onChange={setValue}
          onCommit={onCommit}
          normalize={(text) => text.trim()}
        />
      );
    };
    render(<TestComponent />);

    await userEvent.type(getInput(), "  Elf  ");
    await userEvent.tab();

    expect(onCommit).toHaveBeenCalledWith("Elf");
  });

  it("does not save when normalize returns null", async () => {
    const onCommit = vi.fn();
    const TestComponent = () => {
      const [value, setValue] = useState("Human");
      return (
        <TextInput
          value={value}
          onChange={setValue}
          onCommit={onCommit}
          normalize={() => null}
        />
      );
    };
    render(<TestComponent />);

    await userEvent.type(getInput(), "???");
    await userEvent.tab();

    expect(onCommit).not.toHaveBeenCalled();
  });

  it("reverts to empty on Escape", async () => {
    const TestComponent = () => {
      const [value, setValue] = useState("Human");
      return (
        <TextInput
          value={value}
          onChange={setValue}
          onCommit={vi.fn()}
        />
      );
    };
    render(<TestComponent />);

    await userEvent.type(getInput(), "oid{Escape}");
    expect(getInput().value).toBe("");
  });

  it("still calls the caller's blur and keydown handlers", () => {
    const onBlur = vi.fn();
    const onKeyDown = vi.fn();
    const TestComponent = () => {
      const [value, setValue] = useState("");
      return (
        <TextInput
          value={value}
          onChange={setValue}
          onCommit={vi.fn()}
          onBlur={onBlur}
          onKeyDown={onKeyDown}
        />
      );
    };
    render(<TestComponent />);

    fireEvent.keyDown(getInput(), { key: "a" });
    fireEvent.blur(getInput());

    expect(onKeyDown).toHaveBeenCalledTimes(1);
    expect(onBlur).toHaveBeenCalledTimes(1);
  });

  describe("manual save with commitTrigger", () => {
    it("should save when commitTrigger changes", async () => {
      const onCommit = vi.fn();
      const TestComponent = () => {
        const [value, setValue] = useState("initial");
        const [trigger, setTrigger] = useState(0);
        return (
          <div>
            <TextInput
              value={value}
              onChange={setValue}
              onCommit={onCommit}
              commitTrigger={trigger}
            />
            <button onClick={() => setTrigger((prev) => prev + 1)}>Trigger</button>
          </div>
        );
      };

      render(<TestComponent />);
      const input = getInput();

      // Type a new value
      await userEvent.type(input, " changed");
      expect(onCommit).not.toHaveBeenCalled();

      // Change trigger - SHOULD save
      await userEvent.click(screen.getByText("Trigger"));
      expect(onCommit).toHaveBeenCalledWith("initial changed");
    });

    it("should save on blur", async () => {
      const onCommit = vi.fn();
      const TestComponent = () => {
        const [value, setValue] = useState("initial");
        return (
          <TextInput
            value={value}
            onChange={setValue}
            onCommit={onCommit}
          />
        );
      };
      render(<TestComponent />);

      await userEvent.type(getInput(), " changed");
      await userEvent.tab();

      expect(onCommit).toHaveBeenCalledWith("initial changed");
    });

    it("should save on Enter", async () => {
      const onCommit = vi.fn();
      const TestComponent = () => {
        const [value, setValue] = useState("initial");
        return (
          <TextInput
            value={value}
            onChange={setValue}
            onCommit={onCommit}
          />
        );
      };
      render(<TestComponent />);

      const input = getInput();
      await userEvent.type(input, " changed{Enter}");

      expect(onCommit).toHaveBeenCalledWith("initial changed");
    });

    it("should normalize before saving", async () => {
      const onCommit = vi.fn();
      const TestComponent = () => {
        const [value, setValue] = useState("");
        return (
          <TextInput
            value={value}
            onChange={setValue}
            onCommit={onCommit}
            normalize={(text) => text.trim()}
          />
        );
      };
      render(<TestComponent />);

      const input = getInput();
      await userEvent.type(input, "  hello  ");
      await userEvent.tab();

      expect(onCommit).toHaveBeenCalledWith("hello");
    });
  });
});
