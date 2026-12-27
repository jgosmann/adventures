import { test, expect } from "@playwright/test"

test("selection of climbing grade conversion", async ({ page }) => {
  await page.goto("/posts/190716-squamish/")
  const firstGradeSelector = page.locator(".climbingGrade").first()

  await expect(
    firstGradeSelector.locator("xpath=ancestor::astro-island").first()
  ).not.toHaveAttribute("ssr", "")
  await expect(firstGradeSelector.getByTestId("grade-system")).toHaveText("YDS")

  await firstGradeSelector.click()
  await expect(firstGradeSelector.locator("form")).toHaveCSS("opacity", "1")

  await firstGradeSelector
    .getByRole("radio", { name: "Show original grades" })
    .click()
  await expect(firstGradeSelector.getByTestId("grade-system")).toHaveText("YDS")

  await firstGradeSelector.locator('input[value="UIAA"]').check()
  await expect(firstGradeSelector.getByTestId("grade-system")).toHaveText("YDS")

  await page.mouse.click(5, 5)
  await expect(firstGradeSelector.locator("form")).toHaveCSS("opacity", "0")
  await expect(firstGradeSelector.getByTestId("grade-system")).toHaveText("UIAA")
})
