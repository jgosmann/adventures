import leaflet from "leaflet"
import type { MarkerProps } from "react-leaflet"
import { Marker as LeafletMarker } from "react-leaflet"

import icon from "leaflet/dist/images/marker-icon.png?url"
import iconRetina from "leaflet/dist/images/marker-icon-2x.png?url"
import iconShadow from "leaflet/dist/images/marker-shadow.png?url"

export type { MarkerProps }

const Marker = (props: MarkerProps) => {
  const DefaultIcon = new leaflet.Icon({
    iconAnchor: [12, 41],
    iconRetinaUrl: iconRetina,
    iconSize: [25, 41],
    iconUrl: icon,
    shadowSize: [41, 41],
    shadowUrl: iconShadow,
    tooltipAnchor: [16, -28],
  })

  return <LeafletMarker icon={DefaultIcon} {...props} />
}

export default Marker
