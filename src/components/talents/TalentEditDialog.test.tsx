import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TalentEditDialog } from "./TalentEditDialog";
import { Talent } from "@/types/talent";

describe("TalentEditDialog", () => {
  const mockTalent: Talent = {
    name: "Test Talent",
    tier: 2,
    activation: false,
    ranked: false,
    ranks: 0,
    rules: "This is a test talent"
  };

  it("renders the edit dialog with talent data", () => {
    const onSave = vi.fn();
    const onCancel = vi.fn();

    render(
      <TalentEditDialog
        talent={mockTalent}
        onSave={onSave}
        onCancel={onCancel}
      />
    );

    expect(screen.getByDisplayValue("Test Talent")).toBeDefined();
    expect(screen.getByDisplayValue("This is a test talent")).toBeDefined();
  });

  it("allows editing the talent name", async () => {
    const onSave = vi.fn();
    const onCancel = vi.fn();
    const user = userEvent.setup();

    render(
      <TalentEditDialog
        talent={mockTalent}
        onSave={onSave}
        onCancel={onCancel}
      />
    );

    const nameInput = screen.getByDisplayValue("Test Talent") as HTMLInputElement;
    await user.clear(nameInput);
    await user.type(nameInput, "New Talent Name");

    const saveBtn = screen.getByText("Save Changes");
    await user.click(saveBtn);

    expect(onSave).toHaveBeenCalledWith(
      expect.objectContaining({
        name: "New Talent Name"
      })
    );
  });

  it("allows toggling the ranked checkbox", async () => {
    const onSave = vi.fn();
    const onCancel = vi.fn();
    const user = userEvent.setup();

    render(
      <TalentEditDialog
        talent={mockTalent}
        onSave={onSave}
        onCancel={onCancel}
      />
    );

    const checkboxes = screen.getAllByRole("checkbox");
    const rankedCheckbox = checkboxes[0];
    await user.click(rankedCheckbox);

    const saveBtn = screen.getByText("Save Changes");
    await user.click(saveBtn);

    expect(onSave).toHaveBeenCalledWith(
      expect.objectContaining({
        ranked: true
      })
    );
  });

  it("shows ranks input when ranked is checked", () => {
    const rankedTalent: Talent = {
      ...mockTalent,
      ranked: true,
      ranks: 2
    };

    const onSave = vi.fn();
    const onCancel = vi.fn();

    render(
      <TalentEditDialog
        talent={rankedTalent}
        onSave={onSave}
        onCancel={onCancel}
      />
    );

    expect(screen.getByDisplayValue("2")).toBeDefined();
  });

  it("allows toggling the activation checkbox", async () => {
    const onSave = vi.fn();
    const onCancel = vi.fn();
    const user = userEvent.setup();

    render(
      <TalentEditDialog
        talent={mockTalent}
        onSave={onSave}
        onCancel={onCancel}
      />
    );

    const checkboxes = screen.getAllByRole("checkbox");
    const activationCheckbox = checkboxes[1]; // Second checkbox is activation
    await user.click(activationCheckbox);

    const saveBtn = screen.getByText("Save Changes");
    await user.click(saveBtn);

    expect(onSave).toHaveBeenCalledWith(
      expect.objectContaining({
        activation: true
      })
    );
  });

  it("allows editing the rules/description", async () => {
    const onSave = vi.fn();
    const onCancel = vi.fn();
    const user = userEvent.setup();

    render(
      <TalentEditDialog
        talent={mockTalent}
        onSave={onSave}
        onCancel={onCancel}
      />
    );

    const rulesTextarea = screen.getByDisplayValue("This is a test talent");
    await user.clear(rulesTextarea);
    await user.type(rulesTextarea, "New talent description");

    const saveBtn = screen.getByText("Save Changes");
    await user.click(saveBtn);

    expect(onSave).toHaveBeenCalledWith(
      expect.objectContaining({
        rules: "New talent description"
      })
    );
  });

  it("prevents saving with empty name", async () => {
    const onSave = vi.fn();
    const onCancel = vi.fn();
    const user = userEvent.setup();

    // Mock alert to prevent console noise
    vi.spyOn(window, 'alert').mockReturnValue();

    render(
      <TalentEditDialog
        talent={mockTalent}
        onSave={onSave}
        onCancel={onCancel}
      />
    );

    const nameInput = screen.getByDisplayValue("Test Talent");
    await user.clear(nameInput);

    const saveBtn = screen.getByText("Save Changes");
    await user.click(saveBtn);

    expect(onSave).not.toHaveBeenCalled();
  });

  it("calls onCancel when cancel button is clicked", async () => {
    const onSave = vi.fn();
    const onCancel = vi.fn();
    const user = userEvent.setup();

    render(
      <TalentEditDialog
        talent={mockTalent}
        onSave={onSave}
        onCancel={onCancel}
      />
    );

    const cancelBtn = screen.getByText("Cancel");
    await user.click(cancelBtn);

    expect(onCancel).toHaveBeenCalled();
    expect(onSave).not.toHaveBeenCalled();
  });

  it("dialog content doesn't close when clicked", async () => {
    const onSave = vi.fn();
    const onCancel = vi.fn();
    const user = userEvent.setup();

    const { container } = render(
      <TalentEditDialog
        talent={mockTalent}
        onSave={onSave}
        onCancel={onCancel}
      />
    );

    const dialogContent = container.querySelector(".dialogContent");
    if (dialogContent) {
      await user.click(dialogContent);
    }

    // onCancel should NOT be called when clicking inside the dialog
    expect(onCancel).not.toHaveBeenCalled();
  });

  it("links each label to its control so clicking the label works", () => {
    render(<TalentEditDialog talent={mockTalent} onSave={vi.fn()} onCancel={vi.fn()} />);

    expect(screen.getByLabelText<HTMLInputElement>("Name").value).toBe("Test Talent");
    expect(screen.getByLabelText<HTMLTextAreaElement>("Rules / Description").value).toBe(
      "This is a test talent"
    );
    expect(screen.getByLabelText<HTMLInputElement>("Ranked").type).toBe("checkbox");
    expect(screen.getByLabelText<HTMLInputElement>("Active (Requires Activation)").type).toBe(
      "checkbox"
    );
  });

  it("links the hints to their controls", () => {
    render(<TalentEditDialog talent={mockTalent} onSave={vi.fn()} onCancel={vi.fn()} />);

    expect(screen.getByLabelText("Tier").getAttribute("aria-describedby")).toBe(
      screen.getByText("Tier cannot be changed after creation").id
    );
    expect(screen.getByLabelText("Ranked").getAttribute("aria-describedby")).toBe(
      screen.getByText("If checked, this talent can be purchased multiple times").id
    );
  });
});
