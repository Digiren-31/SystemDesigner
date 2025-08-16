import { Stage, Layer, Line } from 'react-konva';
import Konva from 'konva';
import { Connector, SystemElement } from '../types';
import SystemElementComponent, { getAnchorPosition } from './SystemElement';
import { ConnectorComponent } from './ConnectorComponent';
import { useRef } from 'react';

const MIN_SCALE = 0.01;
const MAX_SCALE = 5;

type Anchor = 'top' | 'bottom' | 'left' | 'right';

interface CanvasProps {
  width: number;
  height: number;
  elements: SystemElement[];
  onUpdateElement: (id: string, newProps: Partial<SystemElement>) => void;
  onSetEditingElementId: (id: string | null) => void;
  stage: { x: number; y: number; scale: number };
  setStage: (stage: { x: number; y: number; scale: number }) => void;
  selectedElementId: string | null;
  onSelectElement: (id: string | null) => void;
  connectors: Connector[];
  onAddConnector: (connector: Omit<Connector, 'id'>) => void;
  connectorDrawingState: { fromId: string; fromAnchor: Anchor } | null;
  onConnectorDragStart: (fromId: string, fromAnchor: Anchor) => void;
  onConnectorDragEnd: (toId: string, toAnchor: Anchor) => void;
  onConnectorDragCancel: () => void;
}

const Canvas = (props: CanvasProps) => {
  const {
    width,
    height,
    elements,
    onUpdateElement,
    onSetEditingElementId,
    stage,
    setStage,
    selectedElementId,
    onSelectElement,
    connectors,
    connectorDrawingState,
    onConnectorDragStart,
    onConnectorDragEnd,
    onConnectorDragCancel,
  } = props;

  const stageRef = useRef<Konva.Stage>(null);

  const handleWheel = (e: Konva.KonvaEventObject<WheelEvent>) => {
    e.evt.preventDefault();
    const scaleBy = 1.1;
    const konvaStage = e.target.getStage();
    if (!konvaStage) return;
    const oldScale = konvaStage.scaleX();
    const pointer = konvaStage.getPointerPosition();
    if (!pointer) return;
    const mousePointTo = {
      x: (pointer.x - konvaStage.x()) / oldScale,
      y: (pointer.y - konvaStage.y()) / oldScale,
    };
    let newScale = e.evt.deltaY > 0 ? oldScale / scaleBy : oldScale * scaleBy;
    newScale = Math.max(MIN_SCALE, Math.min(newScale, MAX_SCALE));
    const newPos = {
      x: pointer.x - mousePointTo.x * newScale,
      y: pointer.y - mousePointTo.y * newScale,
    };
    setStage({ scale: newScale, ...newPos });
  };

  const handleDragEnd = (e: Konva.KonvaEventObject<DragEvent>) => {
    setStage({ ...stage, x: e.target.x(), y: e.target.y() });
  };

  const fromElement = elements.find(el => el.id === connectorDrawingState?.fromId);
  let tempLinePoints: number[] = [];
  if (fromElement && connectorDrawingState) {
    const fromPoint = getAnchorPosition(fromElement, connectorDrawingState.fromAnchor);
    const pointer = stageRef.current?.getPointerPosition();
    if (pointer) {
      const toPoint = {
        x: (pointer.x - stage.x) / stage.scale,
        y: (pointer.y - stage.y) / stage.scale,
      };
      tempLinePoints = [fromPoint.x, fromPoint.y, toPoint.x, toPoint.y];
    }
  }

  return (
    <Stage
      ref={stageRef}
      width={width}
      height={height}
      onWheel={handleWheel}
      onDragEnd={handleDragEnd}
      onClick={(e) => {
        if (e.target === e.target.getStage()) {
          onSelectElement(null);
        }
      }}
      onMouseUp={(e) => {
        if (connectorDrawingState && e.target === e.target.getStage()) {
          onConnectorDragCancel();
        }
      }}
      scaleX={stage.scale}
      scaleY={stage.scale}
      x={stage.x}
      y={stage.y}
      draggable
    >
      <Layer>
        {connectors.map(connector => (
          <ConnectorComponent key={connector.id} connector={connector} elements={elements} />
        ))}
        {elements.map(element => (
          <SystemElementComponent
            key={element.id}
            element={element}
            isSelected={element.id === selectedElementId}
            onSelect={() => onSelectElement(element.id)}
            onUpdate={onUpdateElement}
            onSetEditing={onSetEditingElementId}
            onAnchorMouseDown={onConnectorDragStart}
            onAnchorMouseUp={onConnectorDragEnd}
          />
        ))}
        {connectorDrawingState && <Line points={tempLinePoints} stroke="royalblue" strokeWidth={2} dash={[10, 5]} />}
      </Layer>
    </Stage>
  );
};

export default Canvas;
