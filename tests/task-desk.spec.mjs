// Playwright checks for the sample. Run: npx playwright test tests/ (with a local server on :4173).
import { test, expect } from "@playwright/test";
const BASE = process.env.TASK_DESK_URL || "http://localhost:4173/";

test.beforeEach(async ({ page }) => { await page.goto(BASE); await page.evaluate(() => localStorage.clear()); await page.reload(); });

test("adds a task", async ({ page }) => {
  await page.fill("#task-name", "Review stock");
  await page.click("#add-task");
  await expect(page.locator("#task-list li")).toHaveCount(1);
});
test("rejects a blank task", async ({ page }) => {
  await page.fill("#task-name", "   ");
  await page.click("#add-task");
  await expect(page.locator("#message")).toHaveText("Enter a task name.");
});
test("rejects a duplicate task", async ({ page }) => {
  for (let i = 0; i < 2; i++) { await page.fill("#task-name", "Review stock"); await page.click("#add-task"); }
  await expect(page.locator("#task-list li")).toHaveCount(1);
  await expect(page.locator("#message")).toContainText("already");
});
test("marks a task done and keeps it after reload", async ({ page }) => {
  await page.fill("#task-name", "Review stock");
  await page.click("#add-task");
  await page.click("#task-list button");
  await page.reload();
  await expect(page.locator("#task-list li.done")).toHaveCount(1);
});
