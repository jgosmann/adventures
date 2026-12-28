import type { Decorator } from "@storybook/react"
import Map from "./Map"
import MarkerComponent from "./Marker"

export default {
  title: "Leaflet/Marker",
  component: MarkerComponent,
  decorators: [
    ((Story) => (
      <Map style={{ height: 400 }} center={munich} zoom={12}>
        <Story />
      </Map>
    )) satisfies Decorator,
  ],
  parameters: {
    chromatic: { diffThreshold: 0.7 },
  },
}

const munich: [number, number] = [48.1384, 11.5683]

export const Marker = {
  args: {
    position: munich,
  },
}
