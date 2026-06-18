import type { BaseLayer } from '../types';

interface BaseLayerSwitcherProps {
  baseLayers: BaseLayer[];
  selected: string;
  onSelect: (id: string) => void;
}

export default function BaseLayerSwitcher({ baseLayers, selected, onSelect }: BaseLayerSwitcherProps) {
  return (
    <div className="base-layer-switcher">
      <span className="switcher-label">Mapa base</span>
      <div className="switcher-options">
        {baseLayers.map(bl => (
          <button
            key={bl.id}
            className={`switcher-option ${selected === bl.id ? 'active' : ''}`}
            onClick={() => onSelect(bl.id)}
            title={bl.name}
          >
            {bl.name}
          </button>
        ))}
      </div>
    </div>
  );
}
