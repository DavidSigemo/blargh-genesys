import { act } from "react";
import { within } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { installFoundryMocks } from "../../test/foundryMocks";

const mocks = installFoundryMocks();
const { DiceRollerDialog } = await import("./dice-roller");

describe("DiceRollerDialog", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.game.user.character = null;
  });

  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("titles the window after the skill", () => {
    const dialog = new DiceRollerDialog("Athletics", 2, 1);
    expect(dialog.options.window).toEqual({ title: "Roll Athletics" });
  });

  it("sizes the window to its content", () => {
    expect(DiceRollerDialog.DEFAULT_OPTIONS.position).toEqual({ width: 500, height: "auto" });
    expect(DiceRollerDialog.DEFAULT_OPTIONS.classes).toEqual(["genesys", "dice-roller-dialog"]);
  });

  it("mounts the React roller in the window content", async () => {
    const dialog = new DiceRollerDialog("Athletics", 2, 1);
    await act(() => dialog.render(true));

    const content = dialog.element.querySelector<HTMLElement>(".window-content")!;
    expect(within(content).getByRole("button", { name: /roll dice/i })).toBeDefined();
  });

  it("posts the roll to chat as the user's character and closes", async () => {
    const character = { name: "Kara" };
    mocks.game.user.character = character;
    const dialog = new DiceRollerDialog("Athletics", 2, 1);
    await act(() => dialog.render(true));

    const content = dialog.element.querySelector<HTMLElement>(".window-content")!;
    await act(async () => within(content).getByRole("button", { name: /roll dice/i }).click());

    expect(mocks.getSpeaker).toHaveBeenCalledWith({ actor: character });
    expect(mocks.chatCreate).toHaveBeenCalledTimes(1);
    expect(mocks.chatCreate.mock.calls[0][0].content).toContain("Athletics Roll");
    expect(dialog.rendered).toBe(false);
    expect(document.body.querySelector(".window-content")).toBeNull();
  });

  it("speaks as no actor when the user has no character", async () => {
    const dialog = new DiceRollerDialog("Cool", 1, 0);
    await act(() => dialog.render(true));

    const content = dialog.element.querySelector<HTMLElement>(".window-content")!;
    await act(async () => within(content).getByRole("button", { name: /roll dice/i }).click());

    expect(mocks.getSpeaker).toHaveBeenCalledWith({ actor: null });
  });

  it("can be reopened after closing", async () => {
    const dialog = new DiceRollerDialog("Athletics", 2, 1);
    await act(() => dialog.render(true));
    await act(() => dialog.close());
    await act(() => dialog.render(true));

    const content = dialog.element.querySelector<HTMLElement>(".window-content")!;
    expect(within(content).getByRole("button", { name: /roll dice/i })).toBeDefined();
  });
});
