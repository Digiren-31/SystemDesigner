import { useState, useRef, useLayoutEffect } from 'react';
import Canvas from './components/Canvas';
import Toolbar from './components/Toolbar';
import { Connector, SystemElement } from './types';
import { TextEditor } from './components/TextEditor';
import { PropertiesPanel } from './components/PropertiesPanel';
import './App.css';
import './components/PropertiesPanel.css';

function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [elements, setElements] = useState<SystemElement[]>([]);
  const [selectedElementId, setSelectedElementId] = useState<string | null>(null);
  const [editingElementId, setEditingElementId] = useState<string | null>(null);
  const [stage, setStage] = useState({ x: 0, y: 0, scale: 1 });
  const [connectors, setConnectors] = useState<Connector[]>([]);
  const [connectorDrawingState, setConnectorDrawingState] = useState<{
    fromId: string;
    fromAnchor: 'top' | 'bottom' | 'left' | 'right';
  } | null>(null);

  useLayoutEffect(() => {
    if (containerRef.current) {
      const { width, height } = containerRef.current.getBoundingClientRect();
      setSize({ width, height });

      const resizeObserver = new ResizeObserver(entries => {
        for (let entry of entries) {
          const { width, height } = entry.contentRect;
          setSize({ width, height });
        }
      });

      resizeObserver.observe(containerRef.current);

      return () => resizeObserver.disconnect();
    }
  }, []);

  const handleAddElement = (type: string) => {
    const newElement: SystemElement = {
      id: `el_${Date.now()}`,
      type,
      label: type,
      x: 200,
      y: 200,
    };
    setElements(prevElements => [...prevElements, newElement]);
  };

  const handleUpdateElement = (id: string, newProps: Partial<SystemElement>) => {
    setElements(prevElements =>
      prevElements.map(el => (el.id === id ? { ...el, ...newProps } : el))
    );
  };

  const handleAddConnector = (connector: Omit<Connector, 'id'>) => {
    setConnectors(prev => [...prev, { ...connector, id: `conn_${Date.now()}` }]);
  };

  const handleConnectorDragStart = (fromId: string, fromAnchor: 'top' | 'bottom' | 'left' | 'right') => {
    setConnectorDrawingState({ fromId, fromAnchor });
  };

  const handleConnectorDragEnd = (toId: string, toAnchor: 'top' | 'bottom' | 'left' | 'right') => {
    if (connectorDrawingState) {
      handleAddConnector({
        from: { elementId: connectorDrawingState.fromId, anchor: connectorDrawingState.fromAnchor },
        to: { elementId: toId, anchor: toAnchor },
        style: 'solid',
      });
    }
    setConnectorDrawingState(null);
  };


  const editingElement = elements.find(el => el.id === editingElementId);
  const selectedElement = elements.find(el => el.id === selectedElementId);

  return (
    <div id="app">
      <Toolbar onAddElement={handleAddElement} />
      <div className="canvas-container" ref={containerRef}>
        {size.width > 0 && (
          <Canvas
            width={size.width}
            height={size.height}
            elements={elements}
            onUpdateElement={handleUpdateElement}
            onSetEditingElementId={setEditingElementId}
            stage={stage}
            setStage={setStage}
            selectedElementId={selectedElementId}
            onSelectElement={setSelectedElementId}
            connectors={connectors}
            onAddConnector={handleAddConnector}
            connectorDrawingState={connectorDrawingState}
            onConnectorDragStart={handleConnectorDragStart}
            onConnectorDragEnd={handleConnectorDragEnd}
            onConnectorDragCancel={() => setConnectorDrawingState(null)}
          />
        )}
        {editingElement && (
          <TextEditor
            element={editingElement}
            onUpdate={handleUpdateElement}
            onClose={() => setEditingElementId(null)}
            stage={stage}
          />
        )}
      </div>
      {selectedElement && (
        <PropertiesPanel
          element={selectedElement}
          onUpdate={handleUpdateElement}
          onClose={() => setSelectedElementId(null)}
        />
      )}
    </div>
  );
}

export default App;
