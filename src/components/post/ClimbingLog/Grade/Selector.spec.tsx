import React from "react"
import Selector from "./Selector"
import { render, screen } from "@testing-library/react"

describe("Selector", () => {
  describe("when a different value is selected", () => {
    const onSystemChange = vi.fn()

    beforeEach(() => {
      onSystemChange.mockReset()
      render(
        <Selector
          convertedGrades={[
            { system: "UIAA", value: "5" },
            { system: "YDS", value: "5.6" },
          ]}
          expanded
          xTranslation={0}
          selectedSystem={null}
          onSystemChange={onSystemChange}
        />
      )
      screen.getByLabelText("UIAA").click()
    })

    it("calls onSystemChange", () => {
      expect(onSystemChange).toHaveBeenCalledWith("UIAA")
    })
  })

  describe("when the display original grades option is selected", () => {
    const onSystemChange = vi.fn()

    beforeEach(() => {
      onSystemChange.mockReset()
      render(
        <Selector
          convertedGrades={[
            { system: "UIAA", value: "5" },
            { system: "YDS", value: "5.6" },
          ]}
          expanded
          xTranslation={0}
          selectedSystem={"UIAA"}
          onSystemChange={onSystemChange}
        />
      )
      screen.getByLabelText("Show original grades").click()
    })

    it("calls onSystemChange", () => {
      expect(onSystemChange).toHaveBeenCalledWith(null)
    })
  })
})
