import type { FeatureInfo } from '../types';

interface FeatureInfoProps {
  info: FeatureInfo | null;
  onClose: () => void;
}

export default function FeatureInfoPanel({ info, onClose }: FeatureInfoProps) {
  if (!info) return null;

  const entries = Object.entries(info.attributes).filter(
    ([key, val]) => key !== 'undefined' && val !== undefined && val !== null
  );

  return (
    <div className="feature-info-panel">
      <div className="feature-info-header">
        <h3>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="16" x2="12" y2="12" />
            <line x1="12" y1="8" x2="12.01" y2="8" />
          </svg>
          {info.layerName}
        </h3>
        <button className="close-btn" onClick={onClose} title="Cerrar">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>
      <div className="feature-info-body">
        <table className="attr-table">
          <tbody>
            {entries.map(([key, val]) => (
              <tr key={key}>
                <td className="attr-key">{key}</td>
                <td className="attr-val">{String(val)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
