import { render } from "@testing-library/react"
import { MapContainer } from "react-leaflet"
import Marker from "./Marker"

it("renders URL-based marker assets and removes the map without errors", () => {
  const { container, unmount } = render(
    <MapContainer center={[48.1384, 11.5683]} zoom={12}>
      <Marker position={[48.1384, 11.5683]} />
    </MapContainer>
  )

  const icon = container.querySelector<HTMLImageElement>(".leaflet-marker-icon")
  const shadow = container.querySelector<HTMLImageElement>(
    ".leaflet-marker-shadow"
  )
  expect(icon).not.toBeNull()
  expect(icon?.src).toContain("marker-icon")
  expect(icon?.style.width).toBe("25px")
  expect(icon?.style.height).toBe("41px")
  expect(shadow?.src).toContain("marker-shadow")
  expect(() => unmount()).not.toThrow()
})
