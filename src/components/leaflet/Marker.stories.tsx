import React from "react"
import type { StoryFn } from "@storybook/react"
import Map from "./Map"
import MarkerComponent from "./Marker"

export default {
  title: "Leaflet/Marker",
  component: MarkerComponent,
  decorators: [
    (Story: StoryFn) => (
      <Map style={{ height: 400 }} center={munich} zoom={12}>
        <Story />
      </Map>
    ),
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
