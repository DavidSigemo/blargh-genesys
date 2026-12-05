import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, cleanup, fireEvent } from "@testing-library/react";
import { Button } from "./Button";
import styles from "./Button.module.css";

describe("Button", () => {
  afterEach(() => {
    cleanup();
  });

  it("renders its children", () => {
    render(<Button>Add XP</Button>);
    expect(screen.getByRole("button", { name: "Add XP" })).toBeDefined();
  });

  it("always renders type=button so it never submits the sheet form", () => {
    const onSubmit = vi.fn((event: Event) => event.preventDefault());
    const { container } = render(
      <form onSubmit={(e) => onSubmit(e.nativeEvent)}>
        <Button>Inside a form</Button>
      </form>
    );

    const button = screen.getByRole("button");
    expect(button.getAttribute("type")).toBe("button");
    fireEvent.click(button);
    expect(onSubmit).not.toHaveBeenCalled();
    expect(container.querySelector("form")).not.toBeNull();
  });

  it("ignores a type passed through untyped props", () => {
    const props = { type: "submit" } as Record<string, unknown>;
    render(<Button {...props}>Save</Button>);
    expect(screen.getByRole("button").getAttribute("type")).toBe("button");
  });

  it("defaults to a medium secondary button", () => {
    render(<Button>Cancel</Button>);
    const { classList } = screen.getByRole("button");

    expect(classList.contains(styles.button)).toBe(true);
    expect(classList.contains(styles.secondary)).toBe(true);
    expect(classList.contains(styles.md)).toBe(true);
    expect(classList.contains(styles.square)).toBe(false);
  });

  it.each(["primary", "secondary", "ghost"] as const)("applies the %s variant", (variant) => {
    render(<Button variant={variant}>Label</Button>);
    expect(screen.getByRole("button").classList.contains(styles[variant])).toBe(true);
  });

  it.each(["sm", "md", "lg"] as const)("applies the %s size", (size) => {
    render(<Button size={size}>Label</Button>);
    expect(screen.getByRole("button").classList.contains(styles[size])).toBe(true);
  });

  it("applies the square shape for symbol buttons", () => {
    render(
      <Button square aria-label="Add skill">
        +
      </Button>
    );
    expect(screen.getByRole("button", { name: "Add skill" }).classList.contains(styles.square)).toBe(true);
  });

  it("adds a custom className alongside its own classes", () => {
    render(<Button className="fullWidth">Attack</Button>);
    const { classList } = screen.getByRole("button");

    expect(classList.contains("fullWidth")).toBe(true);
    expect(classList.contains(styles.button)).toBe(true);
  });

  it("passes native button attributes through", () => {
    render(
      <Button title="Remove last skill" name="removeSkill" data-testid="remove">
        −
      </Button>
    );
    const button = screen.getByTestId("remove");

    expect(button.getAttribute("title")).toBe("Remove last skill");
    expect(button.getAttribute("name")).toBe("removeSkill");
  });

  it("calls onClick when clicked", () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Roll</Button>);

    fireEvent.click(screen.getByRole("button"));

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("does not call onClick when disabled", () => {
    const onClick = vi.fn();
    render(
      <Button onClick={onClick} disabled>
        Roll
      </Button>
    );

    fireEvent.click(screen.getByRole("button"));

    expect(screen.getByRole("button").hasAttribute("disabled")).toBe(true);
    expect(onClick).not.toHaveBeenCalled();
  });
});
