import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createDialogButton, installFoundryMocks } from "./test/foundryMocks";

const mocks = installFoundryMocks();
const { GenesysCharacterData } = await import("./js/data/character");
const { GenesysCareerData } = await import("./js/data/career");
const { GenesysCharacterSheet } = await import("./js/sheets/character-sheet");
const { genesysAPI } = await import("./js/dialogs/dice-roller");
await import("./blargh-genesys");


const ORIGINAL_CONTENT = '<div>Attack!</div><button class="d100-crit-roll">Roll d100</button>';

function renderChatMessage(content = ORIGINAL_CONTENT) {
  const message = { content, update: vi.fn(async () => message) };
  const html = document.createElement("li");
  html.innerHTML = content;
  document.body.append(html);
  mocks.hooks.on.get("renderChatMessageHTML")!(message, html, {});
  return { message, html };
}

/** Clicks the crit button and waits for the dialog and roll to finish. */
async function clickCritButton(html: HTMLElement) {
  html.querySelector<HTMLButtonElement>(".d100-crit-roll")!.click();
  await vi.waitFor(() => expect(mocks.dialogWait).toHaveBeenCalled());
  await new Promise((resolve) => setTimeout(resolve, 0));
}

describe("blargh-genesys init hook", () => {
  it("registers the system API without replacing system metadata", () => {
    const system = mocks.game.system;

    mocks.hooks.once.get("init")!();

    expect(mocks.game.system).toBe(system);
    expect(system).toMatchObject({ id: "blargh-genesys", api: genesysAPI });
  });

  it("registers the character data model and type labels", () => {
    mocks.hooks.once.get("init")!();

    expect(mocks.CONFIG.Actor.dataModels.player).toBe(GenesysCharacterData);
    expect(mocks.CONFIG.Actor.typeLabels).toEqual({ player: "Character", vehicle: "Vehicle" });
    expect(mocks.CONFIG.Item.dataModels.career).toBe(GenesysCareerData);
  });

  it("replaces the core v1 actor sheet with the V2 character sheet", () => {
    mocks.hooks.once.get("init")!();

    expect(mocks.unregisterSheet).toHaveBeenCalledWith("core", mocks.V1ActorSheet);
    expect(mocks.registerSheet).toHaveBeenCalledWith("blargh-genesys", GenesysCharacterSheet, {
      types: ["player"],
      makeDefault: true,
    });
  });
});

describe("critical injury chat button", () => {
  beforeEach(() => {
    mocks.dialogWait.mockClear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    document.body.innerHTML = "";
  });

  it("asks for prior injuries and appends the rolled injury to the message", async () => {
    mocks.dialogWait.mockResolvedValueOnce(20);
    vi.spyOn(Math, "random").mockReturnValue(0.5); // d100 roll of 51
    const { message, html } = renderChatMessage();

    await clickCritButton(html);

    expect(message.update).toHaveBeenCalledTimes(1);
    const { content } = (message.update.mock.calls[0] as unknown as [{ content: string }])[0];
    expect(content.startsWith(ORIGINAL_CONTENT)).toBe(true);
    expect(content).toContain("51 + 20 (prior injuries)");
    expect(content).toContain("71–75");
    expect(content).toContain("Hamstrung");
    expect(html.querySelector(".d100-crit-roll")).toBeNull();
  });

  it("omits the prior injury bonus when there are none", async () => {
    mocks.dialogWait.mockResolvedValueOnce(0);
    vi.spyOn(Math, "random").mockReturnValue(0); // d100 roll of 1
    const { message, html } = renderChatMessage();

    await clickCritButton(html);

    const { content } = (message.update.mock.calls[0] as unknown as [{ content: string }])[0];
    expect(content).toContain("Minor Nick");
    expect(content).not.toContain("prior injuries");
  });

  it.each([
    ["cancelled", "cancel"],
    ["dismissed", null],
  ])("does nothing when the dialog is %s", async (_case, result) => {
    mocks.dialogWait.mockResolvedValueOnce(result);
    const { message, html } = renderChatMessage();

    await clickCritButton(html);

    expect(message.update).not.toHaveBeenCalled();
    expect(html.querySelector(".d100-crit-roll")).not.toBeNull();
  });

  it("offers prior injury counts from 0 to 100 in steps of 10", async () => {
    const { html } = renderChatMessage();
    await clickCritButton(html);

    const config = mocks.dialogWait.mock.calls[0][0];
    const select = createDialogButton(config.content).form!.querySelector("select")!;
    expect([...select.options].map((option) => option.value)).toEqual(
      ["0", "10", "20", "30", "40", "50", "60", "70", "80", "90", "100"]
    );
    expect(select.value).toBe("0");
  });

  it("reads the selected prior injury count from the dialog form", async () => {
    const { html } = renderChatMessage();
    await clickCritButton(html);

    const config = mocks.dialogWait.mock.calls[0][0];
    const button = createDialogButton(config.content);
    button.form!.querySelector("select")!.value = "30";

    const rollButton = config.buttons.find((b: { action: string }) => b.action === "roll");
    expect(rollButton.callback(new Event("click"), button)).toBe(30);
  });

  it("ignores messages without a crit button", () => {
    const { html } = renderChatMessage("<div>Just a skill check</div>");
    expect(html.querySelector(".d100-crit-roll")).toBeNull();
  });
});
