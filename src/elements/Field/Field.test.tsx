import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { Field } from "./Field";
import { TextInput } from "../TextInput/TextInput";
import styles from "./Field.module.css";

describe("Field", () => {
  afterEach(() => {
    cleanup();
  });

  it("links the label to the control with a generated id", () => {
    const TestComponent = () => {
      const [value, setValue] = useState("Soldier");
      return (
        <Field label="Career">
          <TextInput value={value} onChange={setValue} onCommit={vi.fn()} />
        </Field>
      );
    };
    render(<TestComponent />);

    const input = screen.getByLabelText<HTMLInputElement>("Career");
    expect(input.value).toBe("Soldier");
    expect(input.id).not.toBe("");
  });

  it("keeps an id the control already has", () => {
    render(
      <Field label="Career">
        <input id="career" />
      </Field>
    );

    expect(screen.getByLabelText("Career").id).toBe("career");
  });

  it("gives each field its own id", () => {
    render(
      <>
        <Field label="First">
          <input />
        </Field>
        <Field label="Second">
          <input />
        </Field>
      </>
    );

    expect(screen.getByLabelText("First").id).not.toBe(screen.getByLabelText("Second").id);
  });

  it("focuses the control when the label is clicked", async () => {
    const TestComponent = () => {
      const [value, setValue] = useState("");
      return (
        <Field label="Species">
          <TextInput value={value} onChange={setValue} onCommit={vi.fn()} />
        </Field>
      );
    };
    render(<TestComponent />);

    await userEvent.click(screen.getByText("Species"));

    expect(document.activeElement).toBe(screen.getByLabelText("Species"));
  });

  it("links a hint so screen readers announce it with the control", () => {
    render(
      <Field label="Tier" hint="Tier cannot be changed after creation">
        <select>
          <option>1</option>
        </select>
      </Field>
    );

    expect(screen.getByLabelText("Tier").getAttribute("aria-describedby")).toBe(
      screen.getByText("Tier cannot be changed after creation").id
    );
  });

  it("keeps the control's own aria-describedby alongside the hint", () => {
    render(
      <Field label="Ranks" hint="1 to 5">
        <input aria-describedby="xp-cost" />
      </Field>
    );

    const describedBy = screen.getByLabelText("Ranks").getAttribute("aria-describedby")!.split(" ");
    expect(describedBy).toEqual(["xp-cost", screen.getByText("1 to 5").id]);
  });

  it("adds no aria-describedby without a hint", () => {
    render(
      <Field label="Name">
        <input />
      </Field>
    );

    expect(screen.getByLabelText("Name").hasAttribute("aria-describedby")).toBe(false);
  });

  it("puts a checkbox before its label in the inline layout", () => {
    const { container } = render(
      <Field label="Ranked" inline>
        <input type="checkbox" />
      </Field>
    );
    const wrapper = container.firstElementChild!;

    expect(wrapper.classList.contains(styles.inline)).toBe(true);
    expect(wrapper.children[0].tagName).toBe("INPUT");
    expect(wrapper.children[1].tagName).toBe("LABEL");
  });

  it("toggles an inline checkbox when its label is clicked", async () => {
    const onChange = vi.fn();
    render(
      <Field label="Ranked" inline>
        <input type="checkbox" onChange={onChange} />
      </Field>
    );

    await userEvent.click(screen.getByText("Ranked"));

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(screen.getByLabelText<HTMLInputElement>("Ranked").checked).toBe(true);
  });

  it("adds a custom className alongside its own", () => {
    const { container } = render(
      <Field label="Soak" className="centered">
        <input />
      </Field>
    );
    const wrapper = container.firstElementChild!;

    expect(wrapper.classList.contains("centered")).toBe(true);
    expect(wrapper.classList.contains(styles.field)).toBe(true);
  });
});
