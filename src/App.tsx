import { useState, useCallback } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './App.css';

import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import BaseLayerSwitcher from './components/BaseLayerSwitcher';
import LayerPanel from './components/LayerPanel';
import FeatureInfoPanel from './components/FeatureInfo';
import MapView from './components/MapView';

import { thematicLayers, baseLayers } from './data/layers';
import type { FeatureInfo } from './types';

function App() {
  const [layers, setLayers] = useState([...thematicLayers]);
  const [selectedBaseLayer, setSelectedBaseLayer] = useState(baseLayers[0].id);
  const [featureInfo, setFeatureInfo] = useState<FeatureInfo | null>(null);
  const [flyTo, setFlyTo] = useState<[number, number] | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleToggleLayer = useCallback((id: string) => {
    setLayers(prev => prev.map(l => l.id === id ? { ...l, visible: !l.visible } : l));
  }, []);

  const handleFeatureClick = useCallback((info: FeatureInfo) => {
    setFeatureInfo(info);
  }, []);

  const handleCloseInfo = useCallback(() => {
    setFeatureInfo(null);
  }, []);

  const handleMapReady = useCallback((_map: L.Map) => {
    void _map;
  }, []);

  const handleSearchResult = useCallback((latlng: [number, number], _name: string) => {
    void _name;
    setFlyTo(latlng);
    setTimeout(() => setFlyTo(null), 2000);
  }, []);

  const handleBaseLayerChange = useCallback((id: string) => {
    setSelectedBaseLayer(id);
  }, []);

  return (
    <div className="app">
      <Navbar onToggleSidebar={() => setSidebarOpen(o => !o)} />

      <div className="app-header-controls">
        <div className="header-left">
          <SearchBar onSearchResult={handleSearchResult} />
        </div>
        <div className="header-right">
          <BaseLayerSwitcher
            baseLayers={baseLayers}
            selected={selectedBaseLayer}
            onSelect={handleBaseLayerChange}
          />
        </div>
      </div>

      <div className="app-body">
        <aside className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
          <LayerPanel
            layers={layers}
            onToggleLayer={handleToggleLayer}
            onFeatureClick={handleFeatureClick}
          />
          <div className="sidebar-info">
            <div className="info-card">
              <h4>Ayuda</h4>
              <ul>
                <li>Haz clic en un elemento del mapa para ver sus atributos</li>
                <li>Usa el buscador para localizar lugares</li>
                <li>Activa/desactiva capas desde este panel</li>
              </ul>
            </div>
            <div className="info-card coord-info">
              <h4>Coordenadas</h4>
              <p>EPSG:4326 - WGS 84</p>
              <p className="coord-demo">Centro: 13.65°N, 89.17°O</p>
            </div>
          </div>
        </aside>

        <main className="map-wrapper">
          <MapView
            layers={layers}
            onFeatureClick={handleFeatureClick}
            selectedBaseLayer={selectedBaseLayer}
            onMapReady={handleMapReady}
            flyTo={flyTo}
          />
          <FeatureInfoPanel info={featureInfo} onClose={handleCloseInfo} />
        </main>
      </div>
    </div>
  );
}

export default App;
