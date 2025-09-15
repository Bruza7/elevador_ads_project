import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';

// Fix para os ícones padrão do Leaflet no React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

function MapUpdater() {
  const map = useMap();
  useEffect(() => {
    map.invalidateSize();
  }, [map]);
  return null;
}

const WorkingMapComponent = ({ adsData = [], className }) => {
  const position = [-23.5505, -46.6333]; // São Paulo coordinates

  return (
    <div className={className} style={{ height: '500px', width: '100%' }}>
      <MapContainer 
        center={position} 
        zoom={13} 
        scrollWheelZoom={true} 
        style={{ height: '100%', width: '100%' }}
      >
        <MapUpdater />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {/* Marcador principal */}
        <Marker position={position}>
          <Popup>
            Centro de São Paulo
          </Popup>
        </Marker>
        
        {/* Marcadores dos anúncios */}
        {adsData.map((ad) => (
          <Marker 
            key={ad.id} 
            position={[ad.coordinates.lat, ad.coordinates.lng]}
          >
            <Popup>
              <div>
                <h3 style={{ margin: 0, fontSize: '14px', fontWeight: 'bold' }}>
                  {ad.title}
                </h3>
                <p style={{ margin: '4px 0', fontSize: '12px' }}>
                  {ad.address}
                </p>
                <p style={{ margin: '4px 0', fontSize: '12px', color: '#dc2626' }}>
                  {ad.price} / {ad.duration}
                </p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default WorkingMapComponent;

