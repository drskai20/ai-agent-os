import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { paths, themes } from "./screens";

for (const path of paths) {
  for (const theme of themes) {
    test(`${path} ${theme}: loads clean with no sideways scroll`, async ({ page }) => {
      const errors: string[] = [];
      page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
      page.on("pageerror", (e) => errors.push(e.message));
      await page.addInitScript((t) => localStorage.setItem("theme", t), theme);
      await page.goto(path);
      await page.waitForLoadState("networkidle");
      await expect(page.locator("html")).toHaveClass(new RegExp(theme));
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
      expect(errors).toEqual([]);
      const axe = await new AxeBuilder({ page }).analyze();
      expect(axe.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
    });
  }
}

test("the toggle switches theme", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.getByRole("button", { name: "Switch light or dark" }).click();
  await expect(page.locator("html")).toHaveClass(/light/);
});

test("the ask box is on the first screen of the Hub", async ({ page }) => {
  await page.goto("/hub");
  await expect(page.getByLabel("Your question")).toBeInViewport({ ratio: 1 });
  const ask = await page.getByLabel("Your question").boundingBox();
  const menu = await page.getByRole("navigation", { name: "Screens" }).boundingBox();
  const phone = page.viewportSize()!.width < 768;
  if (phone) expect(ask!.y).toBeLessThan(menu!.y);
});
