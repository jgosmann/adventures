import { ConfirmationButtonView } from "./ConfirmationButton"
import { ProcessingState } from "./ProcessingState"
import { expect, within } from "@storybook/test"

export default {
  title: "Doveseed/Confirmation Button",
  component: ConfirmationButtonView,
}

export const Initial = {
  args: {
    submitLabel: "Submit",
    state: ProcessingState.Initial,
    email: "foo@example.com",
    token: "some-opaque-token",
  },
}

export const RequestOngoing = {
  args: {
    ...Initial.args,
    state: ProcessingState.RequestOngoing,
  },
}

export const Success = {
  args: {
    ...Initial.args,
    state: ProcessingState.Success,
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const button = within(canvasElement).getByRole("button", { name: /submit/i })
    await expect(button).toBeDisabled()
    await expect(getComputedStyle(button).backgroundColor).toBe("rgb(51, 161, 29)")
    await expect(getComputedStyle(button).backgroundImage).toBe("none")
  },
}

export const Error = {
  args: {
    ...Initial.args,
    state: ProcessingState.Error,
  },
}
