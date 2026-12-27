import { test, expect } from "@playwright/test"

test("search function", async ({ page }) => {
  await page.goto("/")
  await page.getByPlaceholder("Search").first().fill("Zugspitz")
  await page.getByTitle("Submit search").first().click()

  await expect(page.getByText("Zugspitz crossing")).toBeVisible()
})
