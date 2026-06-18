import type { GeoLayer, BaseLayer } from "../types";

export const baseLayers: BaseLayer[] = [
  {
    id: "osm",
    name: "OpenStreetMap",
    url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  },
  {
    id: "osm-topo",
    name: "Topográfico",
    url: "https://tile.opentopomap.org/{z}/{x}/{y}.png",
    attribution: '&copy; <a href="https://opentopomap.org">OpenTopoMap</a>',
  },
  {
    id: "satellite",
    name: "Satelital",
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    attribution: "&copy; Esri",
  },
  {
    id: "dark",
    name: "CartoDB Dark",
    url: "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
    attribution: '&copy; <a href="https://carto.com/">CARTO</a>',
  },
];



export const thematicLayers: GeoLayer[] = [
  {
    id: "distritos",
    name: "Distritos",
    type: "wms",
    visible: true,
    url: "http://localhost:8081/geoserver/wms",
    layers: "guia_webmapping:distritos",
    attribution: "Centro Nacional de Registros",
    legend:
      "http://localhost:8081/geoserver/wms?REQUEST=GetLegendGraphic&VERSION=1.0.0&FORMAT=image/png&WIDTH=20&HEIGHT=20&LAYER=guia_webmapping:distritos",
    opacity: 0.7,
  },
  {
    id: "cerros",
    name: "Cerros",
    type: "wms",
    visible: true,
    url: "http://localhost:8081/geoserver/wms",
    layers: "guia_webmapping:cerros",
    attribution: "Centro Nacional de Registros",
    legend:
      "http://localhost:8081/geoserver/wms?REQUEST=GetLegendGraphic&VERSION=1.0.0&FORMAT=image/png&WIDTH=20&HEIGHT=20&LAYER=guia_webmapping:cerros",
    opacity: 0.7,
  },
  {
    id: "rios",
    name: "Ríos",
    type: "wms",
    visible: true,
    url: "http://localhost:8081/geoserver/wms",
    layers: "guia_webmapping:rios",
    attribution: "Centro Nacional de Registros",
    legend:
      "http://localhost:8081/geoserver/wms?REQUEST=GetLegendGraphic&VERSION=1.0.0&FORMAT=image/png&WIDTH=20&HEIGHT=20&LAYER=guia_webmapping:rios",
    opacity: 0.7,
  },
];

export const layerCategories = [
  { name: "GeoServer", layers: ["distritos", "cerros", "rios"] },
];

export const searchData = [
  {
    name: "San Salvador",
    latlng: [13.69, -89.19] as [number, number],
    layer: "Distritos",
  },
  {
    name: "Santa Tecla",
    latlng: [13.67, -89.28] as [number, number],
    layer: "Distritos",
  },
  {
    name: "Soyapango",
    latlng: [13.71, -89.15] as [number, number],
    layer: "Distritos",
  },
  {
    name: "Mejicanos",
    latlng: [13.73, -89.21] as [number, number],
    layer: "Distritos",
  },
  {
    name: "Apopa",
    latlng: [13.81, -89.18] as [number, number],
    layer: "Distritos",
  },
];
