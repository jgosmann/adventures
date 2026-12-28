import { test, expect } from "@playwright/test"

test("year archives and numbered pages are accessible", async ({ page }) => {
  const yearResponse = await page.goto("/year/2023")
  expect(yearResponse?.status()).toBe(200)
  await expect(page).toHaveTitle(/2023/)
  await expect(page.locator(".post-preview-list > li").first()).toBeVisible()

  const pageResponse = await page.goto("/page/2")
  expect(pageResponse?.status()).toBe(200)
  await expect(page.locator(".post-preview-list > li").first()).toBeVisible()
})
