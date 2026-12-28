import { render } from "@testing-library/react"
import OverviewMap from "./OverviewMap"

it("clusters nearby post markers and removes the map without errors", () => {
  const width = vi
    .spyOn(HTMLElement.prototype, "clientWidth", "get")
    .mockReturnValue(800)
  const height = vi
    .spyOn(HTMLElement.prototype, "clientHeight", "get")
    .mockReturnValue(600)
  const { container, unmount } = render(
    <OverviewMap
      posts={[
        { id: "first", data: { map: "48.1384, 11.5683" } },
        { id: "second", data: { map: "48.1384, 11.5683" } },
      ]}
    />
  )

  expect(container.querySelector(".marker-cluster")).toHaveTextContent("2")
  expect(() => unmount()).not.toThrow()
  width.mockRestore()
  height.mockRestore()
})
