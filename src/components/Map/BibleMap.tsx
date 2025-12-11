import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { Icon } from 'leaflet';
import { BibleEvent } from '../../data/events';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icon
import markerIconPng from "leaflet/dist/images/marker-icon.png";
import markerIcon2xPng from "leaflet/dist/images/marker-icon-2x.png";
import markerShadowPng from "leaflet/dist/images/marker-shadow.png";

const defaultIcon = new Icon({
  iconUrl: markerIconPng,
  iconRetinaUrl: markerIcon2xPng,
  shadowUrl: markerShadowPng,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const selectedIcon = new Icon({
  iconUrl: markerIconPng,
  iconRetinaUrl: markerIcon2xPng,
  shadowUrl: markerShadowPng,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
  className: 'selected-marker-icon'
});

interface MapControllerProps {
  selectedEvent: BibleEvent | null;
}

const MapController: React.FC<MapControllerProps> = ({ selectedEvent }) => {
  const map = useMap();

  useEffect(() => {
    if (selectedEvent) {
      map.flyTo(
        [selectedEvent.location.lat, selectedEvent.location.lng],
        8, // Zoom level
        { duration: 2 }
      );
    }
  }, [selectedEvent, map]);

  return null;
};

interface BibleMapProps {
  events: BibleEvent[];
  selectedEvent: BibleEvent | null;
  onEventSelect: (event: BibleEvent) => void;
  language: 'en' | 'zh';
}

const BibleMap: React.FC<BibleMapProps> = ({ events, selectedEvent, onEventSelect, language }) => {
  return (
    <div className="w-full h-full relative z-0">
      <MapContainer
        center={[31.7683, 35.2137]} // Jerusalem center
        zoom={4}
        scrollWheelZoom={true}
        className="w-full h-full"
        style={{ background: '#aad3df' }}
      >
        {language === 'zh' ? (
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
        ) : (
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
            url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          />
        )}

        <MapController selectedEvent={selectedEvent} />

        {events.map((event) => {
          const isSelected = selectedEvent?.id === event.id;
          return (
            <Marker
              key={event.id}
              position={[event.location.lat, event.location.lng]}
              icon={isSelected ? selectedIcon : defaultIcon}
              zIndexOffset={isSelected ? 1000 : 0}
              eventHandlers={{
                click: () => onEventSelect(event),
              }}
            >
              <Popup>
                <div className="text-center">
                  <h3 className="font-bold text-lg font-heading">{event.title}</h3>
                  <p className="text-sm">{event.location.name}</p>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
};

export default BibleMap;
