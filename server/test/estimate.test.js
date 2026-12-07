import "./env.js";
import assert from "node:assert/strict";
import { describe, it } from "node:test";

// No database in the tests: the history can't be read, so the estimate uses its DEFAULTS.
const { estimateCost } = await import("../src/assistant/estimate.js");
const { isQuickEdit } = await import("../src/assistant/quick-turn.js");

const total = (text) => text.match(/TOTAL: about ([\d,]+) credits, up to about ([\d,]+)/).slice(1).map((n) => Number(n.replace(/,/g, "")));

describe("estimate_cost", () => {
  it("prices free changes as only the assistant's answer", async () => {
    const text = await estimateCost({ steps: [{ tool: "update_site_scripts" }, { tool: "edit_file" }] });
    assert.match(text, /Free \(no model needed[^)]*\): update_site_scripts, edit_file/);
    assert.deepEqual(total(text), [300, 1000]);
  });

  it("prices a complex page edit above a small one, and counts pages", async () => {
    const [small] = total(await estimateCost({ steps: [{ tool: "edit_page", task_size: "small" }] }));
    const [complex] = total(await estimateCost({ steps: [{ tool: "edit_page", task_size: "complex" }] }));
    assert.ok(complex > small);
    const [twelveLow, twelveHigh] = total(await estimateCost({ steps: [{ tool: "create_page", task_size: "standard", count: 12 }] }));
    assert.ok(twelveLow >= 12_000 && twelveHigh >= 30_000);
  });

  it("treats a drawn picture as free and a made one as paid", async () => {
    assert.match(await estimateCost({ steps: [{ tool: "create_image", picture: false }] }), /Free/);
    assert.match(await estimateCost({ steps: [{ tool: "create_image", picture: true, quality: "high" }] }), /a high picture/);
  });
});

describe("quick page edit: questions and many pages go to the AI", () => {
  for (const [text, quick] of [
    ["Remove meet the bakers section from about page", true],
    ["On homepage change the price to £5", true],
    ["Remove meet the bakers section from about page. How much will it cost?", false],
    ["remove the photo on homepage, what credits?", false],
    ["Make 12 new pages, one for each of our farm suppliers, with a photo and their story", false],
    ["Just suggest how to make the about page better, don't change anything", false],
  ]) {
    it(`${quick ? "takes" : "leaves"}: ${text}`, () => assert.equal(isQuickEdit(text), quick));
  }
});
