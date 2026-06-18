import { useState } from 'react';
import type { GeoLayer, FeatureInfo } from '../types';

interface LayerPanelProps {
  layers: GeoLayer[];
  onToggleLayer: (id: string) => void;
  onFeatureClick: (info: FeatureInfo) => void;
}

export default function LayerPanel({ layers, onToggleLayer, onFeatureClick }: LayerPanelProps) {
  const [collapsed, setCollapsed] = useState(false);

  const visibleCount = layers.filter(l => l.visible).length;

  return (
    <div className="layer-panel">
      <button
        className="panel-toggle"
        onClick={() => setCollapsed(!collapsed)}
        title={collapsed ? 'Mostrar capas' : 'Ocultar capas'}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          {collapsed
            ? <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            : <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          }
        </svg>
        <span>Capas ({visibleCount})</span>
      </button>

      {!collapsed && (
        <div className="layer-list">
          {layers.map(layer => (
            <div
              key={layer.id}
              className={`layer-item ${layer.visible ? 'active' : ''}`}
              onClick={() => {
                const clickLayer = layers.find(l => l.id === layer.id);
                if (!clickLayer?.visible && layer.type === 'geojson') {
                  const features = (layer.data as GeoJSON.FeatureCollection)?.features;
                  if (features?.length === 1) {
                    const coords = (features[0].geometry as GeoJSON.Point)?.coordinates;
                    if (coords) {
                      onFeatureClick({
                        layerName: layer.name,
                        attributes: features[0].properties || {},
                        latlng: [coords[1], coords[0]],
                      });
                    }
                  }
                }
              }}
            >
              <label className="layer-check" onClick={e => e.stopPropagation()}>
                <input
                  type="checkbox"
                  checked={layer.visible}
                  onChange={() => onToggleLayer(layer.id)}
                />
                <span className="check-indicator" />
              </label>

              <div className="layer-info">
                <span className="layer-name">{layer.name}</span>
                {layer.legend && (
                  <div className="layer-legend">
                    <img src={layer.legend} alt={`${layer.name} legend`} width="20" height="20" />
                  </div>
                )}
                {layer.type === 'geojson' && (
                  <span className="layer-badge vector">Vector</span>
                )}
                {layer.type === 'wms' && (
                  <span className="layer-badge wms">WMS</span>
                )}
              </div>

              <div className="layer-controls" onClick={e => e.stopPropagation()}>
                <button
                  className="layer-opacity-btn"
                  title="Ajustar opacidad"
                  onClick={() => {
                    alert(`Opacidad actual de "${layer.name}": ${(layer.opacity ?? 1) * 100}%`);
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" opacity="0.4" />
                    <circle cx="12" cy="12" r="4" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
