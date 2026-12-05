import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { CharacterExperience } from "./CharacterExperience";
import { Experience } from "@/types/experience";

describe("CharacterExperience", () => {
  const mockExperience: Experience = {
    totalXp: 100,
    availableXp: 50,
  };

  it("renders all three sections with correct values", () => {
    const mockOnAddXp = vi.fn();

    render(<CharacterExperience experience={mockExperience} onAddXp={mockOnAddXp} />);

    expect(screen.getByText("Total Experience")).toBeTruthy();
    expect(screen.getByText("100")).toBeTruthy();

    expect(screen.getByText("Available Experience")).toBeTruthy();

    expect(screen.getByText("Spent Experience")).toBeTruthy();
    // Both available and spent XP are 50 in this case
    const fiftyElements = screen.getAllByText("50");
    expect(fiftyElements.length).toBe(2);
  });

  it("calculates spent XP correctly", () => {
    const mockOnAddXp = vi.fn();
    const experience: Experience = {
      totalXp: 200,
      availableXp: 75,
    };

    render(<CharacterExperience experience={experience} onAddXp={mockOnAddXp} />);

    expect(screen.getByText("125")).toBeTruthy(); // 200 - 75 = 125
  });

  it("calls onAddXp when Add XP button is clicked", () => {
    const mockOnAddXp = vi.fn();

    render(<CharacterExperience experience={mockExperience} onAddXp={mockOnAddXp} />);

    const input = screen.getByPlaceholderText("XP to add") as HTMLInputElement;
    const button = screen.getByText("Add XP");

    fireEvent.change(input, { target: { value: "25" } });
    fireEvent.click(button);

    expect(mockOnAddXp).toHaveBeenCalledWith(25);
  });

  it("clears input after adding XP", () => {
    const mockOnAddXp = vi.fn();

    render(<CharacterExperience experience={mockExperience} onAddXp={mockOnAddXp} />);

    const input = screen.getByPlaceholderText("XP to add") as HTMLInputElement;
    const button = screen.getByText("Add XP");

    fireEvent.change(input, { target: { value: "25" } });
    expect(input.value).toBe("25");

    fireEvent.click(button);

    expect(input.value).toBe("");
  });

  it("calls onAddXp when Enter key is pressed in input", () => {
    const mockOnAddXp = vi.fn();

    render(<CharacterExperience experience={mockExperience} onAddXp={mockOnAddXp} />);

    const input = screen.getByPlaceholderText("XP to add");

    fireEvent.change(input, { target: { value: "30" } });
    fireEvent.keyPress(input, { key: "Enter", code: "Enter", charCode: 13 });

    expect(mockOnAddXp).toHaveBeenCalledWith(30);
  });

  it("does not call onAddXp with zero or negative values", () => {
    const mockOnAddXp = vi.fn();

    render(<CharacterExperience experience={mockExperience} onAddXp={mockOnAddXp} />);

    const input = screen.getByPlaceholderText("XP to add") as HTMLInputElement;
    const button = screen.getByText("Add XP");

    // Try with 0
    fireEvent.change(input, { target: { value: "0" } });
    fireEvent.click(button);

    expect(mockOnAddXp).not.toHaveBeenCalled();
    expect(input.value).toBe("0"); // Should NOT be cleared

    // Try with negative
    fireEvent.change(input, { target: { value: "-5" } });
    fireEvent.click(button);

    expect(mockOnAddXp).not.toHaveBeenCalled();
  });

  it("displays spent XP as 0 when available XP equals total XP", () => {
    const mockOnAddXp = vi.fn();
    const experience: Experience = {
      totalXp: 100,
      availableXp: 100,
    };

    render(<CharacterExperience experience={experience} onAddXp={mockOnAddXp} />);

    const spentXpElements = screen.getAllByText("0");
    expect(spentXpElements.length).toBeGreaterThan(0);
  });

  it("renders input with min=0 and type=number attributes", () => {
    const mockOnAddXp = vi.fn();

    render(<CharacterExperience experience={mockExperience} onAddXp={mockOnAddXp} />);

    const input = screen.getByPlaceholderText("XP to add") as HTMLInputElement;
    expect(input.min).toBe("0");
    expect(input.type).toBe("number");
  });

  it("displays both available and spent XP correctly", () => {
    const mockOnAddXp = vi.fn();
    const experience: Experience = {
      totalXp: 300,
      availableXp: 120,
    };

    render(<CharacterExperience experience={experience} onAddXp={mockOnAddXp} />);

    // Check the display values
    expect(screen.getByText("300")).toBeTruthy(); // Total
    expect(screen.getByText("180")).toBeTruthy(); // Spent (300 - 120)
  });
});
