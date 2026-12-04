// Reads every painted colour. Green is only allowed on the small Connected dot.
import { expect, test, type Page } from "@playwright/test";
import { paths, themes } from "./screens";

function findGreen(page: Page) {
  return page.evaluate(() => {
    const ctx = Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d", { willReadFrequently: true })!;
    const isGreen = (color: string) => {
      ctx.clearRect(0, 0, 1, 1);
      ctx.fillStyle = color;
      ctx.fillRect(0, 0, 1, 1);
      const [r = 0, g = 0, b = 0, a = 0] = ctx.getImageData(0, 0, 1, 1).data;
      const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
      if (a < 8 || d < 30) return false;
      const hue = 60 * (max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4);
      return hue >= 70 && hue <= 175;
    };
    const found: string[] = [];
    const colour = /(?:rgba?|hsla?|oklab|oklch|lab|lch|color)\([^()]*\)|#[0-9a-f]{3,8}/gi;
    const props = ["color", "background-color", "background-image", "border-top-color", "border-right-color", "border-bottom-color", "border-left-color", "outline-color", "box-shadow", "text-decoration-color", "fill", "stroke", "caret-color"];
    for (const el of [document.documentElement, ...document.querySelectorAll("*")]) {
      if (el.closest("[data-connected-dot]")) continue;
      for (const pseudo of [null, "::before", "::after"]) {
        const style = getComputedStyle(el, pseudo);
        for (const prop of props) {
          for (const value of style.getPropertyValue(prop).match(colour) ?? []) {
            if (isGreen(value)) found.push(`${el.tagName.toLowerCase()} ${prop} ${value}`);
          }
        }
      }
    }
    return [...new Set(found)];
  });
}

for (const path of paths) {
  for (const theme of themes) {
    test(`@green ${path} ${theme}`, async ({ page }) => {
      await page.addInitScript((t) => localStorage.setItem("theme", t), theme);
      await page.goto(path);
      await page.waitForLoadState("networkidle");
      expect(await findGreen(page)).toEqual([]);
    });
  }
}

test("@green the checker really catches green", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => (document.body.style.color = "rgb(20, 160, 70)"));
  expect((await findGreen(page)).length).toBeGreaterThan(0);
});
