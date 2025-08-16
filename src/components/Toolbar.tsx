import './Toolbar.css';

export const TOOLS = [
  'API Gateway',
  'Load Balancer',
  'Application Server',
  'Web Server',
  'Relational Database',
  'NoSQL Database',
  'Data Warehouse',
  'Cache',
];

interface ToolbarProps {
  onAddElement: (type: string) => void;
}

const Toolbar = ({ onAddElement }: ToolbarProps) => {
  return (
    <div className="toolbar">
      <div className="toolbar-header">Elements</div>
      <div className="toolbar-content">
        {TOOLS.map((tool) => (
          <div
            key={tool}
            className="tool-item"
            onClick={() => onAddElement(tool)}
            // Make it draggable in the future for drag-and-drop functionality
            draggable
            onDragStart={(e) => {
              e.dataTransfer.setData('text/plain', tool);
            }}
          >
            {tool}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Toolbar;
