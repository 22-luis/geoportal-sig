export interface GeoLayer {
  id: string;
  name: string;
  type: 'wms' | 'vector' | 'geojson';
  visible: boolean;
  url?: string;
  layers?: string;
  attribution?: string;
  data?: GeoJSON.FeatureCollection;
  style?: Record<string, unknown>;
  legend?: string;
  opacity?: number;
}

export interface BaseLayer {
  id: string;
  name: string;
  url: string;
  attribution: string;
  thumbnail?: string;
}

export interface FeatureInfo {
  layerName: string;
  attributes: Record<string, unknown>;
  latlng: [number, number];
}

export interface SearchResult {
  name: string;
  latlng: [number, number];
  layer?: string;
}
