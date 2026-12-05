import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, cleanup, fireEvent, waitFor } from "@testing-library/react";
import { SkillsTable } from "./SkillsTable";
import { SkillData } from "../../types/skills";
import { createDialogButton, installFoundryMocks } from "../../test/foundryMocks";

const mocks = installFoundryMocks();

function renderTable(skills: Record<string, SkillData>, extraProps: Partial<Parameters<typeof SkillsTable>[0]> = {}) {
  const onRemoveSkill = vi.fn();
  render(
    <SkillsTable
      title="Custom Skills"
      skills={skills}
      category="custom"
      characteristics={["brawn", "agility"]}
      isCustom
      onUpdateField={vi.fn()}
      onRankToggle={vi.fn()}
      onOpenRoller={vi.fn()}
      onAddSkill={vi.fn()}
      onRemoveSkill={onRemoveSkill}
      {...extraProps}
    />
  );
  return { onRemoveSkill };
}

function clickRemove() {
  fireEvent.click(screen.getByTitle("Remove last skill"));
}

const TWO_SKILLS: Record<string, SkillData> = {
  custom_1: { name: "Juggling", characteristic: "agility", rank: 0, career: false },
  custom_2: { name: "Haggling", characteristic: "brawn", rank: 1, career: false },
};

describe("SkillsTable remove skill", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    cleanup();
  });

  describe("with one skill", () => {
    const ONE_SKILL = { custom_1: TWO_SKILLS.custom_1 };

    it("asks for confirmation and removes the skill when confirmed", async () => {
      mocks.dialogConfirm.mockResolvedValueOnce(true);
      const { onRemoveSkill } = renderTable(ONE_SKILL);

      clickRemove();

      await waitFor(() => expect(onRemoveSkill).toHaveBeenCalledWith("custom", "custom_1"));
      expect(mocks.dialogConfirm.mock.calls[0][0].content).toContain('Remove skill "Juggling"?');
      expect(mocks.dialogWait).not.toHaveBeenCalled();
    });

    it.each([
      ["declined", false],
      ["dismissed", null],
    ])("keeps the skill when the confirmation is %s", async (_case, result) => {
      mocks.dialogConfirm.mockResolvedValueOnce(result);
      const { onRemoveSkill } = renderTable(ONE_SKILL);

      clickRemove();

      await waitFor(() => expect(mocks.dialogConfirm).toHaveBeenCalled());
      await Promise.resolve();
      expect(onRemoveSkill).not.toHaveBeenCalled();
    });

    it("escapes the skill name in the confirmation", async () => {
      renderTable({ custom_1: { name: "<b>Bold</b>", characteristic: "brawn" } });

      clickRemove();

      await waitFor(() => expect(mocks.dialogConfirm).toHaveBeenCalled());
      expect(mocks.dialogConfirm.mock.calls[0][0].content).toContain("&lt;b&gt;Bold&lt;/b&gt;");
    });
  });

  describe("with several skills", () => {
    it("removes the skill picked in the dialog", async () => {
      mocks.dialogWait.mockResolvedValueOnce("custom_2");
      const { onRemoveSkill } = renderTable(TWO_SKILLS);

      clickRemove();

      await waitFor(() => expect(onRemoveSkill).toHaveBeenCalledWith("custom", "custom_2"));
    });

    it.each([
      ["cancelled", "cancel"],
      ["dismissed", null],
    ])("removes nothing when the dialog is %s", async (_case, result) => {
      mocks.dialogWait.mockResolvedValueOnce(result);
      const { onRemoveSkill } = renderTable(TWO_SKILLS);

      clickRemove();

      await waitFor(() => expect(mocks.dialogWait).toHaveBeenCalled());
      await Promise.resolve();
      expect(onRemoveSkill).not.toHaveBeenCalled();
    });

    it("lists every skill and reads the selected one from the dialog form", async () => {
      renderTable(TWO_SKILLS);

      clickRemove();
      await waitFor(() => expect(mocks.dialogWait).toHaveBeenCalled());

      const config = mocks.dialogWait.mock.calls[0][0];
      const button = createDialogButton(config.content);
      const select = button.form!.querySelector("select")!;
      expect([...select.options].map((o) => [o.value, o.text])).toEqual([
        ["custom_1", "Juggling"],
        ["custom_2", "Haggling"],
      ]);

      select.value = "custom_2";
      const removeButton = config.buttons.find((b: { action: string }) => b.action === "remove");
      expect(removeButton.callback(new Event("click"), button)).toBe("custom_2");
    });

    it("escapes skill names in the dialog", async () => {
      renderTable({
        custom_1: { name: "<img src=x>", characteristic: "brawn" },
        custom_2: TWO_SKILLS.custom_2,
      });

      clickRemove();
      await waitFor(() => expect(mocks.dialogWait).toHaveBeenCalled());

      const content: string = mocks.dialogWait.mock.calls[0][0].content;
      expect(content).toContain("&lt;img src=x&gt;");
      expect(content).not.toContain("<img");
    });

    it("removes custom knowledge skills from the custom category", async () => {
      mocks.dialogWait.mockResolvedValueOnce("custom-knowledge-2");
      const { onRemoveSkill } = renderTable(
        {},
        {
          isCustom: false,
          isCustomKnowledge: true,
          customCategory: "customKnowledge",
          category: "general",
          customSkills: {
            "custom-knowledge-1": { name: "Knowledge (Lore)", characteristic: "intellect" },
            "custom-knowledge-2": { name: "Knowledge (Arcana)", characteristic: "intellect" },
          },
        }
      );

      clickRemove();

      await waitFor(() =>
        expect(onRemoveSkill).toHaveBeenCalledWith("customKnowledge", "custom-knowledge-2")
      );
    });
  });
});
