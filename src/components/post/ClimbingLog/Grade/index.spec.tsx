import { fireEvent, render, screen } from "@testing-library/react"
import { Provider } from "jotai"
import React, { useEffect } from "react"
import Grade from "."
import { useSportGradeSystem } from "./GradeContext"

const SetDefaultSystem = () => {
  const [, setSystem] = useSportGradeSystem()
  useEffect(() => {
    setSystem("YDS")
  }, [])
  return null
}

describe("Grade", () => {
  beforeEach(() => {
    localStorage.clear()
    render(
      <Provider>
        <SetDefaultSystem />
        <Grade system="UIAA" value="8+" />
      </Provider>
    )
  })

  it("displays the grade in the selected default system", () => {
    expect(screen.getByTestId("grade-system")).toHaveTextContent("YDS")
  })

  it("lists the grade conversions in the title text", () => {
    expect(screen.getByTestId("grade").title).toEqual(
      "UIAA 8+\nYDS 5.11d\nfrench 7a+"
    )
  })

  it("opens the selector and keeps it open when clicking inside", () => {
    const selector = screen.getByTestId("grade-selector")
    expect(selector).not.toHaveClass("expanded")
    fireEvent.click(screen.getByTestId("grade"))
    expect(selector).toHaveClass("expanded")
    fireEvent.click(selector)
    expect(selector).toHaveClass("expanded")
  })

  it.each(["outside", "escape", "blur"])(
    "closes the selector on %s",
    action => {
      const grade = screen.getByTestId("grade")
      fireEvent.click(grade)
      expect(screen.getByTestId("grade-selector")).toHaveClass("expanded")
      if (action === "outside") fireEvent.click(document.body)
      if (action === "escape") fireEvent.keyDown(grade, { code: "Escape" })
      if (action === "blur") fireEvent.blur(grade)
      expect(screen.getByTestId("grade-selector")).not.toHaveClass("expanded")
    }
  )

  it("changes the default system when the selection is committed", () => {
    const grade = screen.getByTestId("grade")
    fireEvent.click(grade)
    fireEvent.click(screen.getByLabelText("UIAA"))
    fireEvent.blur(grade)
    expect(screen.getByTestId("grade-system")).toHaveTextContent("UIAA")
    expect(localStorage.getItem("defaultSportGradeSystem")).toBe("UIAA")
  })
})
