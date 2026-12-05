import { act } from "react";
import { within } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { installFoundryMocks } from "../../test/foundryMocks";

const mocks = installFoundryMocks();
const { WeaponRollerDialog } = await import("./weapon-roller");

function createDialog() {
  return new WeaponRollerDialog("Sword", "Melee", 1, 2, "+2", 3, 2);
}

describe("WeaponRollerDialog", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.game.user.character = null;
  });

  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("titles the window after the weapon", () => {
    expect(createDialog().options.window).toEqual({ title: "Roll Sword" });
  });

  it("sizes the window to its content", () => {
    expect(WeaponRollerDialog.DEFAULT_OPTIONS.position).toEqual({ width: 500, height: "auto" });
    expect(WeaponRollerDialog.DEFAULT_OPTIONS.classes).toEqual(["genesys", "weapon-roller-dialog"]);
  });

  it("mounts the React roller in the window content", async () => {
    const dialog = createDialog();
    await act(() => dialog.render(true));

    const content = dialog.element.querySelector<HTMLElement>(".window-content")!;
    expect(within(content).getByText("Melee Roll")).toBeDefined();
    expect(within(content).getByRole("button", { name: /roll attack/i })).toBeDefined();
  });

  it("posts the attack to chat as the user's character and closes", async () => {
    const character = { name: "Kara" };
    mocks.game.user.character = character;
    const dialog = createDialog();
    await act(() => dialog.render(true));

    const content = dialog.element.querySelector<HTMLElement>(".window-content")!;
    await act(async () => within(content).getByRole("button", { name: /roll attack/i }).click());

    expect(mocks.getSpeaker).toHaveBeenCalledWith({ actor: character });
    expect(mocks.chatCreate).toHaveBeenCalledTimes(1);
    expect(mocks.chatCreate.mock.calls[0][0].content).toContain("Sword - Melee Attack");
    expect(dialog.rendered).toBe(false);
    expect(document.body.querySelector(".window-content")).toBeNull();
  });
});
