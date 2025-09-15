import React, { useEffect, useRef } from 'react';
import { Map, View } from 'ol';
import TileLayer from 'ol/layer/Tile';
import OSM from 'ol/source/OSM';
import VectorLayer from 'ol/layer/Vector';
import VectorSource from 'ol/source/Vector';
import Feature from 'ol/Feature';
import Point from 'ol/geom/Point';
import { fromLonLat } from 'ol/proj';
import { Style, Icon, Text, Fill, Stroke } from 'ol/style';
import Overlay from 'ol/Overlay';
import 'ol/ol.css';

const OpenLayersMapComponent = ({ adsData = [], className }) => {
  const mapRef = useRef();
  const mapInstanceRef = useRef();
  const popupRef = useRef();
  const overlayRef = useRef();

  useEffect(() => {
    if (!mapRef.current) return;

    // Criar o overlay para o popup
    const popupElement = document.createElement('div');
    popupElement.className = 'ol-popup';
    popupElement.innerHTML = `
      <a href="#" class="ol-popup-closer"></a>
      <div class="ol-popup-content"></div>
    `;
    popupRef.current = popupElement;

    const overlay = new Overlay({
      element: popupElement,
      autoPan: true,
      autoPanAnimation: {
        duration: 250,
      },
    });
    overlayRef.current = overlay;

    // Criar fonte de dados vetoriais para os marcadores
    const vectorSource = new VectorSource();

    // Adicionar marcadores dos anúncios
    adsData.forEach((ad) => {
      const feature = new Feature({
        geometry: new Point(fromLonLat([ad.coordinates.lng, ad.coordinates.lat])),
        ad: ad,
      });

      feature.setStyle(
        new Style({
          image: new Icon({
            anchor: [0.5, 1],
            src: 'data:image/svg+xml;base64,' + btoa(`
              <svg width="25" height="41" viewBox="0 0 25 41" xmlns="http://www.w3.org/2000/svg">
                <path d="M12.5 0C5.6 0 0 5.6 0 12.5C0 19.4 12.5 41 12.5 41S25 19.4 25 12.5C25 5.6 19.4 0 12.5 0Z" fill="#dc2626"/>
                <circle cx="12.5" cy="12.5" r="6" fill="white"/>
              </svg>
            `),
          }),
        })
      );

      vectorSource.addFeature(feature);
    });

    // Criar camada vetorial
    const vectorLayer = new VectorLayer({
      source: vectorSource,
    });

    // Criar o mapa
    const map = new Map({
      target: mapRef.current,
      layers: [
        new TileLayer({
          source: new OSM({
            url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
          }),
        }),
        vectorLayer,
      ],
      overlays: [overlay],
      view: new View({
        center: fromLonLat([-46.6333, -23.5505]), // São Paulo
        zoom: 13,
      }),
    });

    mapInstanceRef.current = map;

    // Adicionar evento de clique nos marcadores
    map.on('click', (event) => {
      const feature = map.forEachFeatureAtPixel(event.pixel, (feature) => feature);
      
      if (feature) {
        const ad = feature.get('ad');
        const coordinate = event.coordinate;
        
        const content = `
          <div style="min-width: 200px;">
            <h3 style="margin: 0 0 8px 0; font-size: 14px; font-weight: bold; color: #dc2626;">
              ${ad.title}
            </h3>
            <p style="margin: 4px 0; font-size: 12px; color: #666;">
              ${ad.address}
            </p>
            <p style="margin: 4px 0; font-size: 12px; color: #dc2626; font-weight: bold;">
              ${ad.price} / ${ad.duration}
            </p>
            <div style="margin-top: 8px; font-size: 11px; color: #888;">
              <span>👁 ${ad.views}</span> • 
              <span>📺 ${ad.screens} telas</span>
            </div>
          </div>
        `;
        
        popupElement.querySelector('.ol-popup-content').innerHTML = content;
        overlay.setPosition(coordinate);
      } else {
        overlay.setPosition(undefined);
      }
    });

    // Adicionar evento para fechar popup
    popupElement.querySelector('.ol-popup-closer').onclick = function () {
      overlay.setPosition(undefined);
      return false;
    };

    // Cleanup
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.setTarget(null);
      }
    };
  }, [adsData]);

  return (
    <>
      <div 
        ref={mapRef} 
        className={className}
        style={{ 
          height: '500px', 
          width: '100%',
          position: 'relative'
        }}
      />
      <style jsx>{`
        .ol-popup {
          position: absolute;
          background-color: white;
          box-shadow: 0 1px 4px rgba(0,0,0,0.2);
          padding: 15px;
          border-radius: 10px;
          border: 1px solid #cccccc;
          bottom: 12px;
          left: -50px;
          min-width: 200px;
        }
        .ol-popup:after, .ol-popup:before {
          top: 100%;
          border: solid transparent;
          content: " ";
          height: 0;
          width: 0;
          position: absolute;
          pointer-events: none;
        }
        .ol-popup:after {
          border-top-color: white;
          border-width: 10px;
          left: 48px;
          margin-left: -10px;
        }
        .ol-popup:before {
          border-top-color: #cccccc;
          border-width: 11px;
          left: 48px;
          margin-left: -11px;
        }
        .ol-popup-closer {
          text-decoration: none;
          position: absolute;
          top: 2px;
          right: 8px;
        }
        .ol-popup-closer:after {
          content: "✖";
        }
      `}</style>
    </>
  );
};

export default OpenLayersMapComponent;

