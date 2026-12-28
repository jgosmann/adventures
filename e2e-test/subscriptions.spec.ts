import { test, expect } from "@playwright/test"
import { randomUUID } from "node:crypto"
import getEmail from "./getEmail.js"

test("the subscription process", async ({ page }) => {
  const email = `e2e-${randomUUID()}@example.com`

  await page.route(/google\.com/, route => route.abort())

  await page.addInitScript(() => {
    const originalFetch = window.fetch
    window.fetch = (url, options) =>
      originalFetch(
        url
          .toString()
          .replace(
            "https://doveseed.adventures.jgosmann.de",
            "http://127.0.0.1:6001"
          ),
        options
      )

    type CaptchaCallback = (captcha: string) => void
    let captchaSuccessCallback: CaptchaCallback
    ;(window as unknown as Record<string, object>).grecaptcha = {
      execute: () => captchaSuccessCallback("dummyCaptcha"),
      render: (_elem: unknown, parameters: { callback: CaptchaCallback }) => {
        if (parameters) {
          captchaSuccessCallback = parameters.callback
        }
        return 42
      },
      getResponse: () => "dummy-response",
      ready: () => {},
      reset: () => {},
    }
  })

  await page.goto("/subscribe")
  await page.waitForFunction(
    () =>
      typeof (window as { onRecaptchaLoad?: () => void }).onRecaptchaLoad ===
      "function"
  )
  await page.evaluate(() =>
    (window as unknown as { onRecaptchaLoad: () => void }).onRecaptchaLoad()
  )

  await page.getByPlaceholder("Email address").fill(email)
  await page.getByRole("button", { name: "Subscribe" }).click()
  await expect(
    page.getByRole("button").locator('[data-icon="check"]')
  ).toBeVisible()

  const getConfirmationLink = async (action: string): Promise<string> => {
    let link = ""
    await expect
      .poll(
        async () => {
          const content = await getEmail(email)
          link =
            content
              ?.replaceAll(/=\r?\n/g, "")
              .replaceAll(/=3[dD]/g, "=")
              .match(/<link>(?<link>.*)<\/link>/)?.groups?.link ?? ""
          return link
        },
        { message: `Waiting for ${action} confirmation email` }
      )
      .toContain(`/${action}/confirm/`)
    return link
  }

  await page.goto(await getConfirmationLink("subscribe"))
  await expect(page.getByRole("textbox")).toHaveValue(email)
  await page.getByRole("button", { name: "Confirm" }).click()
  await expect(
    page.getByRole("button").locator('[data-icon="check"]')
  ).toBeVisible()

  await page.goto("/unsubscribe")
  await page.waitForFunction(
    () =>
      typeof (window as { onRecaptchaLoad?: () => void }).onRecaptchaLoad ===
      "function"
  )
  await page.evaluate(() =>
    (window as unknown as { onRecaptchaLoad: () => void }).onRecaptchaLoad()
  )

  await page.getByPlaceholder("Email address").fill(email)
  await page.getByRole("button", { name: "Unsubscribe" }).click()
  await expect(
    page.getByRole("button").locator('[data-icon="check"]')
  ).toBeVisible()

  await page.goto(await getConfirmationLink("unsubscribe"))
  await expect(page.getByRole("textbox")).toHaveValue(email)
  await page.getByRole("button", { name: "Confirm" }).click()
  await expect(
    page.getByRole("button").locator('[data-icon="check"]')
  ).toBeVisible()
})
