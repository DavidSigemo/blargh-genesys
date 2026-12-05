import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Select } from "./Select";

const OPTIONS = [
  { value: "brawn", label: "Brawn" },
  { value: "agility", label: "Agility" },
  { value: "intellect", label: "Intellect" },
];

describe("Select", () => {
  afterEach(() => {
    cleanup();
  });

  it("renders the options with the saved value selected", () => {
    render(<Select aria-label="Characteristic" value="agility" options={OPTIONS} onCommit={vi.fn()} />);
    const select = screen.getByRole<HTMLSelectElement>("combobox", { name: "Characteristic" });

    expect([...select.options].map((o) => [o.value, o.text])).toEqual([
      ["brawn", "Brawn"],
      ["agility", "Agility"],
      ["intellect", "Intellect"],
    ]);
    expect(select.value).toBe("agility");
  });

  it("saves the new value as soon as it is chosen", async () => {
    const onCommit = vi.fn();
    render(<Select aria-label="Characteristic" value="brawn" options={OPTIONS} onCommit={onCommit} />);

    await userEvent.selectOptions(screen.getByRole("combobox"), "intellect");

    expect(onCommit).toHaveBeenCalledTimes(1);
    expect(onCommit).toHaveBeenCalledWith("intellect");
  });

  it("does not save when the same option is chosen again", async () => {
    const onCommit = vi.fn();
    render(<Select aria-label="Characteristic" value="brawn" options={OPTIONS} onCommit={onCommit} />);

    await userEvent.selectOptions(screen.getByRole("combobox"), "brawn");

    expect(onCommit).not.toHaveBeenCalled();
  });

  it("stays controlled by the saved value until the parent updates it", async () => {
    render(<Select aria-label="Characteristic" value="brawn" options={OPTIONS} onCommit={vi.fn()} />);

    await userEvent.selectOptions(screen.getByRole("combobox"), "agility");

    expect(screen.getByRole<HTMLSelectElement>("combobox").value).toBe("brawn");
  });
});
