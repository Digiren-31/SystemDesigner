import { SystemElement } from '../types';
import './PropertiesPanel.css';

interface PropertiesPanelProps {
  element: SystemElement;
  onUpdate: (id: string, newProps: Partial<SystemElement>) => void;
  onClose: () => void;
}

export const PropertiesPanel = ({ element, onUpdate, onClose }: PropertiesPanelProps) => {
  const handleLabelChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onUpdate(element.id, { label: e.target.value });
  };

  const handleColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onUpdate(element.id, { color: e.target.value });
  };

  return (
    <div className="properties-panel">
      <div className="panel-header">
        <span>Properties</span>
        <button onClick={onClose} className="close-btn">&times;</button>
      </div>
      <div className="panel-content">
        <div className="form-group">
          <label htmlFor="label">Label</label>
          <input
            type="text"
            id="label"
            value={element.label}
            onChange={handleLabelChange}
          />
        </div>
        <div className="form-group">
          <label htmlFor="color">Color</label>
          <input
            type="color"
            id="color"
            value={element.color || '#ffffff'}
            onChange={handleColorChange}
          />
        </div>
      </div>
    </div>
  );
};
