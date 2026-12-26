import { fireEvent, render, screen } from "@testing-library/react"
import { createStore, Provider } from "jotai"
import React from "react"
import {
  useBoulderingGradeSystem,
  useSportGradeSystem,
} from "./GradeContext"

describe("grade system preferences", () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  const GradeSystems = () => {
    const [bouldering, setBouldering] = useBoulderingGradeSystem()
    const [sport, setSport] = useSportGradeSystem()
    return (
      <>
        <div data-testid="bouldering">{bouldering}</div>
        <div data-testid="sport">{sport}</div>
        <button onClick={() => setBouldering("V")}>Set bouldering</button>
        <button onClick={() => setSport("YDS")}>Set sport</button>
        <button onClick={() => {
          setBouldering(null)
          setSport(null)
        }}>
          Clear
        </button>
      </>
    )
  }

  it("sets and persists the default systems independently", () => {
    render(
      <Provider>
        <GradeSystems />
      </Provider>
    )

    fireEvent.click(screen.getByText("Set bouldering"))
    expect(screen.getByTestId("bouldering")).toHaveTextContent("V")
    expect(screen.getByTestId("sport")).toBeEmptyDOMElement()
    expect(localStorage.getItem("defaultBoulderingGradeSystem")).toBe("V")

    fireEvent.click(screen.getByText("Set sport"))
    expect(screen.getByTestId("sport")).toHaveTextContent("YDS")
    expect(localStorage.getItem("defaultSportGradeSystem")).toBe("YDS")

    fireEvent.click(screen.getByText("Clear"))
    expect(screen.getByTestId("bouldering")).toBeEmptyDOMElement()
    expect(screen.getByTestId("sport")).toBeEmptyDOMElement()
    expect(localStorage.getItem("defaultBoulderingGradeSystem")).toBeNull()
    expect(localStorage.getItem("defaultSportGradeSystem")).toBeNull()
  })

  it("shares selected systems across components using the same store", () => {
    const store = createStore()
    render(
      <Provider store={store}>
        <GradeSystems />
      </Provider>
    )
    render(
      <Provider store={store}>
        <GradeSystems />
      </Provider>
    )

    fireEvent.click(screen.getAllByText("Set bouldering")[0])
    fireEvent.click(screen.getAllByText("Set sport")[0])

    screen.getAllByTestId("bouldering").forEach(element =>
      expect(element).toHaveTextContent("V")
    )
    screen.getAllByTestId("sport").forEach(element =>
      expect(element).toHaveTextContent("YDS")
    )
  })
})
