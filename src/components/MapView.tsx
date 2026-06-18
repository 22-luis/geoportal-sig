import { MapContainer, TileLayer, GeoJSON, LayersControl, ScaleControl, ZoomControl } from 'react-leaflet';
import L from 'leaflet';
import { useEffect, useMemo, useCallback, useState } from 'react';
import { baseLayers } from '../data/layers';
import type { GeoLayer, FeatureInfo } from '../types';
import WMSLayer from './WMSLayer';
import MapController from './MapController';

interface MapViewProps {
  layers: GeoLayer[];
  onFeatureClick: (info: FeatureInfo) => void;
  selectedBaseLayer: string;
  onMapReady: (map: L.Map) => void;
  flyTo: [number, number] | null;
}

const hoverStyle = { weight: 3, color: '#2c3e50', fillOpacity: 0.3 };
const defaultPointStyle = (feature?: GeoJSON.Feature) => {
  const tipo = feature?.properties?.tipo as string;
  const colors: Record<string, string> = {
    Plaza: '#e67e22',
    Monumento: '#9b59b6',
    Parque: '#27ae60',
    Transporte: '#2980b9',
    Salud: '#e74c3c',
    Educación: '#f39c12',
    Cultura: '#1abc9c',
    Comercio: '#d35400',
  };
  const color = colors[tipo] || '#3498db';
  return {
    radius: 8,
    color: '#fff',
    weight: 2,
    fillColor: color,
    fillOpacity: 0.9,
  };
};

function getFeatureLatLng(feature: GeoJSON.Feature): [number, number] {
  const geom = feature.geometry;
  if (geom?.type === 'Point') {
    const coords = geom.coordinates;
    return [coords[1], coords[0]];
  }
  if (geom?.type === 'Polygon' && geom.coordinates[0]?.length) {
    const coords = geom.coordinates[0];
    const sumLat = coords.reduce((s, c) => s + c[1], 0);
    const sumLng = coords.reduce((s, c) => s + c[0], 0);
    return [sumLat / coords.length, sumLng / coords.length];
  }
  return [40.42, -3.75];
}

export default function MapView({ layers, onFeatureClick, selectedBaseLayer, onMapReady, flyTo }: MapViewProps) {
  const currentBase = baseLayers.find(b => b.id === selectedBaseLayer) || baseLayers[0];
  const [map, setMap] = useState<L.Map | null>(null);

  const whenReady = useCallback(() => {
    if (map) onMapReady(map);
  }, [map, onMapReady]);

  useEffect(() => {
    if (map && flyTo) {
      map.flyTo([flyTo[1], flyTo[0]], 15, { duration: 1 });
    }
  }, [map, flyTo]);

  const visibleVectorLayers = useMemo(
    () => layers.filter(l => l.visible && l.type === 'geojson' && l.data),
    [layers]
  );

  const visibleWMSLayers = useMemo(
    () => layers.filter(l => l.visible && l.type === 'wms'),
    [layers]
  );

  return (
    <MapContainer
      center={[13.65, -89.17]}
      zoom={12}
      zoomControl={false}
      className="map-container"
      ref={setMap}
      whenReady={whenReady}
    >
      <ZoomControl position="bottomright" />
      <ScaleControl position="bottomleft" metric={true} />

      <MapController baseLayerId={selectedBaseLayer} />

      <LayersControl position="topright">
        <LayersControl.BaseLayer checked name={currentBase.name}>
          <TileLayer url={currentBase.url} attribution={currentBase.attribution} />
        </LayersControl.BaseLayer>
      </LayersControl>

      {visibleVectorLayers.map(layer => (
        <GeoJSON
          key={layer.id}
          data={layer.data!}
          style={(feature) =>
            feature?.geometry?.type === 'Point'
              ? defaultPointStyle(feature)
              : (layer.style as L.PathOptions)
          }
          pointToLayer={(feature, latlng) =>
            L.circleMarker(latlng, defaultPointStyle(feature))
          }
          onEachFeature={(feature, leafletLayer) => {
            const ll = getFeatureLatLng(feature);
            leafletLayer.on({
              click: () => {
                onFeatureClick({
                  layerName: layer.name,
                  attributes: feature.properties || {},
                  latlng: ll,
                });
              },
              mouseover: (e) => {
                const target = e.target;
                if (feature.geometry?.type !== 'Point') {
                  target.setStyle(hoverStyle);
                }
                if (!L.Browser.ie && !L.Browser.opera && !L.Browser.edge) {
                  target.bringToFront?.();
                }
              },
              mouseout: (e) => {
                const target = e.target;
                if (feature.geometry?.type !== 'Point') {
                  target.setStyle(layer.style as L.PathOptions);
                }
              },
            });
          }}
        />
      ))}

      {visibleWMSLayers.map(layer => (
        <WMSLayer key={layer.id} layer={layer} />
      ))}
    </MapContainer>
  );
}
