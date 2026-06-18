import type { GeoLayer, BaseLayer } from '../types';

export const baseLayers: BaseLayer[] = [
  {
    id: 'osm',
    name: 'OpenStreetMap',
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  },
  {
    id: 'osm-topo',
    name: 'Topográfico',
    url: 'https://tile.opentopomap.org/{z}/{x}/{y}.png',
    attribution: '&copy; <a href="https://opentopomap.org">OpenTopoMap</a>',
  },
  {
    id: 'satellite',
    name: 'Satelital',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: '&copy; Esri',
  },
  {
    id: 'dark',
    name: 'CartoDB Dark',
    url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
    attribution: '&copy; <a href="https://carto.com/">CARTO</a>',
  },
];

const municipiosGeoJSON: GeoJSON.FeatureCollection = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: { nombre: 'Municipio Centro', poblacion: 125000, area_km2: 45.2, provincia: 'Central' },
      geometry: { type: 'Polygon', coordinates: [[[-3.8, 40.4], [-3.7, 40.4], [-3.7, 40.45], [-3.8, 40.45], [-3.8, 40.4]]] },
    },
    {
      type: 'Feature',
      properties: { nombre: 'Municipio Norte', poblacion: 89000, area_km2: 32.1, provincia: 'Norte' },
      geometry: { type: 'Polygon', coordinates: [[[-3.75, 40.45], [-3.65, 40.45], [-3.65, 40.5], [-3.75, 40.5], [-3.75, 40.45]]] },
    },
    {
      type: 'Feature',
      properties: { nombre: 'Municipio Este', poblacion: 67000, area_km2: 28.7, provincia: 'Central' },
      geometry: { type: 'Polygon', coordinates: [[[-3.65, 40.38], [-3.55, 40.38], [-3.55, 40.44], [-3.65, 40.44], [-3.65, 40.38]]] },
    },
    {
      type: 'Feature',
      properties: { nombre: 'Municipio Sur', poblacion: 45000, area_km2: 22.5, provincia: 'Sur' },
      geometry: { type: 'Polygon', coordinates: [[[-3.78, 40.35], [-3.68, 40.35], [-3.68, 40.4], [-3.78, 40.4], [-3.78, 40.35]]] },
    },
    {
      type: 'Feature',
      properties: { nombre: 'Municipio Oeste', poblacion: 52000, area_km2: 30.0, provincia: 'Oeste' },
      geometry: { type: 'Polygon', coordinates: [[[-3.85, 40.37], [-3.78, 40.37], [-3.78, 40.43], [-3.85, 40.43], [-3.85, 40.37]]] },
    },
  ],
};

const puntosInteresGeoJSON: GeoJSON.FeatureCollection = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: { nombre: 'Plaza Mayor', tipo: 'Plaza', direccion: 'Calle Mayor 1' },
      geometry: { type: 'Point', coordinates: [-3.75, 40.42] },
    },
    {
      type: 'Feature',
      properties: { nombre: 'Catedral', tipo: 'Monumento', direccion: 'Plaza de la Catedral' },
      geometry: { type: 'Point', coordinates: [-3.74, 40.418] },
    },
    {
      type: 'Feature',
      properties: { nombre: 'Parque Central', tipo: 'Parque', direccion: 'Av. del Parque' },
      geometry: { type: 'Point', coordinates: [-3.76, 40.425] },
    },
    {
      type: 'Feature',
      properties: { nombre: 'Estación de Tren', tipo: 'Transporte', direccion: 'Plaza de la Estación 1' },
      geometry: { type: 'Point', coordinates: [-3.77, 40.415] },
    },
    {
      type: 'Feature',
      properties: { nombre: 'Hospital General', tipo: 'Salud', direccion: 'Av. de la Salud 100' },
      geometry: { type: 'Point', coordinates: [-3.73, 40.43] },
    },
    {
      type: 'Feature',
      properties: { nombre: 'Universidad', tipo: 'Educación', direccion: 'Campus Universitario' },
      geometry: { type: 'Point', coordinates: [-3.72, 40.41] },
    },
    {
      type: 'Feature',
      properties: { nombre: 'Biblioteca Municipal', tipo: 'Cultura', direccion: 'Calle de la Cultura 50' },
      geometry: { type: 'Point', coordinates: [-3.755, 40.428] },
    },
    {
      type: 'Feature',
      properties: { nombre: 'Mercado Central', tipo: 'Comercio', direccion: 'Plaza del Mercado' },
      geometry: { type: 'Point', coordinates: [-3.745, 40.422] },
    },
  ],
};

export const thematicLayers: GeoLayer[] = [
  {
    id: 'municipios',
    name: 'Municipios',
    type: 'geojson',
    visible: true,
    data: municipiosGeoJSON,
    style: { color: '#e74c3c', weight: 2, fillColor: '#e74c3c', fillOpacity: 0.15 },
    legend: 'https://via.placeholder.com/20/e74c3c/000000?text=%20',
    opacity: 0.8,
  },
  {
    id: 'puntos-interes',
    name: 'Puntos de Interés',
    type: 'geojson',
    visible: true,
    data: puntosInteresGeoJSON,
    style: { color: '#2980b9', weight: 2, fillColor: '#2980b9', fillOpacity: 0.8 },
    legend: 'https://via.placeholder.com/20/2980b9/000000?text=%20',
    opacity: 1,
  },
  {
    id: 'uso-suelo',
    name: 'Uso de Suelo (WMS)',
    type: 'wms',
    visible: false,
    url: 'https://wms.openstreetmap.fr/gwc01/service',
    layers: 'landcover',
    attribution: '&copy; OpenStreetMap contributors',
    legend: 'https://wms.openstreetmap.fr/gwc01/service?REQUEST=GetLegendGraphic&VERSION=1.0.0&FORMAT=image/png&WIDTH=20&HEIGHT=20&LAYER=landcover',
    opacity: 0.6,
  },
  {
    id: 'limites',
    name: 'Límites Administrativos',
    type: 'wms',
    visible: false,
    url: 'https://wms.openstreetmap.fr/gwc01/service',
    layers: 'boundaries',
    attribution: '&copy; OpenStreetMap contributors',
    opacity: 0.7,
  },
];

export const layerCategories = [
  { name: 'Administrativo', layers: ['municipios', 'limites'] },
  { name: 'Temático', layers: ['uso-suelo'] },
  { name: 'Puntos de Interés', layers: ['puntos-interes'] },
];

export const searchData = [
  { name: 'Plaza Mayor', latlng: [-3.75, 40.42] as [number, number], layer: 'Puntos de Interés' },
  { name: 'Catedral', latlng: [-3.74, 40.418] as [number, number], layer: 'Puntos de Interés' },
  { name: 'Parque Central', latlng: [-3.76, 40.425] as [number, number], layer: 'Puntos de Interés' },
  { name: 'Hospital General', latlng: [-3.73, 40.43] as [number, number], layer: 'Puntos de Interés' },
  { name: 'Municipio Centro', latlng: [-3.75, 40.425] as [number, number], layer: 'Municipios' },
  { name: 'Municipio Norte', latlng: [-3.7, 40.475] as [number, number], layer: 'Municipios' },
  { name: 'Municipio Sur', latlng: [-3.73, 40.375] as [number, number], layer: 'Municipios' },
];
