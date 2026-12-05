import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { Panel } from "./Panel";
import { Button } from "../Button/Button";
import styles from "./Panel.module.css";

describe("Panel", () => {
  afterEach(() => {
    cleanup();
  });

  it("renders a section labelled by its title", () => {
    render(<Panel title="Characteristics">Content</Panel>);

    const section = screen.getByRole("region", { name: "Characteristics" });
    expect(section.tagName).toBe("SECTION");
    expect(section.textContent).toContain("Content");
  });

  it("uses an h2 for section panels by default", () => {
    render(<Panel title="Weapons">Content</Panel>);
    expect(screen.getByRole("heading", { name: "Weapons", level: 2 })).toBeDefined();
  });

  it("uses an h3 for sub-panels", () => {
    render(
      <Panel title="General Skills" level={3}>
        Content
      </Panel>
    );
    expect(screen.getByRole("heading", { name: "General Skills", level: 3 })).toBeDefined();
  });

  it("shows header actions beside the title", () => {
    render(
      <Panel title="Custom Skills" actions={<Button title="Add skill">+</Button>}>
        Content
      </Panel>
    );

    const header = screen.getByRole("heading", { name: "Custom Skills" }).parentElement!;
    expect(header.contains(screen.getByTitle("Add skill"))).toBe(true);
  });

  it("shows actions without a title", () => {
    render(<Panel actions={<Button title="Add">+</Button>}>Content</Panel>);

    expect(screen.queryByRole("heading")).toBeNull();
    expect(screen.getByTitle("Add")).toBeDefined();
  });

  it("renders no header or region label without a title or actions", () => {
    const { container } = render(<Panel>Content</Panel>);
    const section = container.querySelector("section")!;

    expect(section.hasAttribute("aria-labelledby")).toBe(false);
    expect(section.children).toHaveLength(1);
    expect(section.textContent).toBe("Content");
  });

  it("applies the default or inset variant", () => {
    const { container, rerender } = render(<Panel>Content</Panel>);
    expect(container.querySelector("section")!.classList.contains(styles.default)).toBe(true);

    rerender(<Panel variant="inset">Content</Panel>);
    expect(container.querySelector("section")!.classList.contains(styles.inset)).toBe(true);
  });

  it("adds custom classes to the panel and its body", () => {
    const { container } = render(
      <Panel className="statBox" bodyClassName="grid">
        Content
      </Panel>
    );
    const section = container.querySelector("section")!;

    expect(section.classList.contains("statBox")).toBe(true);
    expect(section.lastElementChild!.classList.contains("grid")).toBe(true);
  });

  it("passes other attributes to the section", () => {
    render(
      <Panel title="Talents" data-testid="talents-panel">
        Content
      </Panel>
    );
    expect(screen.getByTestId("talents-panel").tagName).toBe("SECTION");
  });
});
