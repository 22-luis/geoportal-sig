import { useMap } from 'react-leaflet';
import { useEffect } from 'react';

interface ZoomControlProps {
  baseLayerId: string;
}

function ZoomHandler({ baseLayerId }: ZoomControlProps) {
  const map = useMap();
  useEffect(() => { map.setZoom(13); }, [baseLayerId, map]);
  return null;
}

export default function MapController({ baseLayerId }: ZoomControlProps) {
  return <ZoomHandler baseLayerId={baseLayerId} />;
}
