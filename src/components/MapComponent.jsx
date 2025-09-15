import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix para os ícones padrão do Leaflet no React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

// Ícone customizado vermelho para os marcadores
const redIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const MapComponent = ({ adsData, className }) => {
  // Centro do mapa em São Paulo
  const center = [-23.5505, -46.6333];

  return (
    <div className={className}>
      <MapContainer 
        center={center} 
        zoom={13} 
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {adsData.map((ad) => (
          <Marker 
            key={ad.id} 
            position={[ad.coordinates.lat, ad.coordinates.lng]}
            icon={redIcon}
          >
            <Popup>
              <div className="p-2">
                <h3 className="font-bold text-sm mb-1">{ad.title}</h3>
                <p className="text-xs text-gray-600 mb-2">{ad.address}</p>
                <div className="flex flex-wrap gap-1 mb-2">
                  {ad.tags.map((tag, index) => (
                    <span 
                      key={index}
                      className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="text-xs">
                  <p><strong>Visualizações:</strong> {ad.views}</p>
                  <p><strong>Frequência:</strong> {ad.frequency}</p>
                  <p><strong>Telas:</strong> {ad.screens}</p>
                  <p className="text-red-600 font-bold">{ad.price} / {ad.duration}</p>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default MapComponent;

