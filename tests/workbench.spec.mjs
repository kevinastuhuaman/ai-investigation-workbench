import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.beforeEach(async ({ page }) => {
  await page.goto("./");
});

test("keeps the product interaction in the first viewport", async ({ page }) => {
  await expect(page.getByRole("heading", { name: "AI Investigation Workbench" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Build investigation plan" })).toBeVisible();
});

test("makes an approved investigation path explicit", async ({ page }) => {
  await page.getByRole("button", { name: "Build investigation plan" }).click();
  await expect(page.getByRole("heading", { name: "Five read-only steps, visible before execution." })).toBeVisible();

  await page.getByRole("button", { name: "Run approved steps" }).click();
  await expect(page.getByText("One source timed out. No healthy result was inferred.")).toBeVisible();

  await page.getByRole("button", { name: "Review hypotheses" }).click();
  await expect(page.getByText("Human review required")).toBeVisible();

  await page.getByRole("button", { name: "Prepare escalation" }).click();
  await expect(page.getByRole("heading", { name: "The agent drafts the handoff. A person owns the action." })).toBeVisible();

  await page.getByRole("button", { name: "Approve and route" }).click();
  await expect(page.getByRole("heading", { name: "The evidence package now has an accountable owner." })).toBeVisible();
  await expect(page.getByText("No production action was taken.")).toBeVisible();
});

test("preserves uncertainty when a reviewer closes the investigation", async ({ page }) => {
  for (const label of [
    "Build investigation plan",
    "Run approved steps",
    "Review hypotheses",
    "Prepare escalation",
  ]) {
    await page.getByRole("button", { name: label }).click();
  }

  await page.getByRole("button", { name: "Close as inconclusive" }).click();
  await expect(page.getByRole("heading", { name: "Incomplete evidence stays incomplete." })).toBeVisible();
});

test("changes the evidence narrative with the selected scenario", async ({ page }) => {
  await page.getByRole("button", { name: "Slow authentication" }).click();
  await expect(page.getByText("Tablet customers", { exact: true })).toBeVisible();
  await expect(page.getByText("Why are customers leaving before the authentication screen becomes usable?")).toBeVisible();
});

test("has no serious accessibility violations across the investigation", async ({ page }) => {
  const scan = async () => {
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations.filter(({ impact }) => impact === "critical" || impact === "serious")).toEqual([]);
  };

  await scan();
  for (const label of [
    "Build investigation plan",
    "Run approved steps",
    "Review hypotheses",
    "Prepare escalation",
  ]) {
    await page.getByRole("button", { name: label }).click();
    await scan();
  }
});

test("does not create page-level horizontal overflow", async ({ page }) => {
  const dimensions = await page.evaluate(() => ({
    clientWidth: document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
  }));
  expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth);
});
