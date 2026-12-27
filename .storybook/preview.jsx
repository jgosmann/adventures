import React from "react"
import { initialize, mswDecorator } from "msw-storybook-addon"
import { handlers } from "../src/mocks/handlers"

initialize()

export const decorators = [
  mswDecorator,
]

export const parameters = {
  controls: {
    matchers: {
      color: /(background|color)$/i,
      date: /Date$/,
    },
  },
  msw: {
    handlers,
  },
}
