/// <reference types="vitest/jsdom" />

import "@testing-library/jest-dom/vitest"
import { cleanup } from "@testing-library/react"
import { server } from "../src/mocks/server"

Object.defineProperty(window, "localStorage", {
  configurable: true,
  value: jsdom.window.localStorage,
})

beforeAll(() => server.listen({ onUnhandledRequest: "error" }))
afterEach(() => {
  cleanup()
  server.resetHandlers()
})
afterAll(() => server.close())
