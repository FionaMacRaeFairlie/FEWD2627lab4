// import React from "react";
// import { MapContainer, TileLayer } from 'react-leaflet';

// const Map = () => {
// const position = [55.86639, -4.24919]

// return(
//   <MapContainer center={position} zoom={9} scrollWheelZoom={true} className="map">
//     <TileLayer
//       attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
//       url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//     />
//   </MapContainer>
// )
// }
// export default Map;

import { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { cafeData } from "../data/locations";
import { Icon } from "leaflet";


const Map = () => {
  const icon = new Icon({
    iconUrl: "/markerIcon.svg",
    iconSize: [20, 20],
  });

  const position = [55.86639, -4.24919];
  const [activeCafe, setActiveCafe] = useState(position);

  const markerClicked = (position) => {
    setActiveCafe(position)
  }

  return (
    <>
      <MapContainer
        center={position}
        zoom={9}
        scrollWheelZoom={true}
        className="map"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {cafeData.map((cafe) => (
          <Marker
            key={cafe.properties.cafe_id}

            position={cafe.geometry.coordinates}
            icon={icon}
            eventHandlers={{ click: () => markerClicked(cafe.geometry.coordinates) }}
          >
            <Popup>
              <div className="popup" role="alert">
                Here is the location of the {cafe.properties.name} cafe. <br />
                {cafe.properties.desc} <br />
              </div>
            </Popup>
          </Marker>
        ))}

      </MapContainer>
      <div className="info">The cafe you have currently selected is located at latitude:{activeCafe[0]} longitude:{activeCafe[1]}.</div>
    </>
  );
};
export default Map;
