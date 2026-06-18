import { WMSTileLayer } from 'react-leaflet';
import type { GeoLayer } from '../types';

interface WMSLayerProps {
  layer: GeoLayer;
}

export default function WMSLayer({ layer }: WMSLayerProps) {
  if (!layer.url || !layer.layers) return null;

  return (
    <WMSTileLayer
      url={layer.url}
      layers={layer.layers}
      opacity={layer.opacity ?? 0.6}
      transparent={true}
      format="image/png"
      attribution={layer.attribution || ''}
    />
  );
}
