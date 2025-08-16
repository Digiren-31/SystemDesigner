import { Group, Rect, Text, Circle } from 'react-konva';
import { SystemElement } from '../types';
import { useState } from 'react';
import Konva from 'konva';

type Anchor = 'top' | 'bottom' | 'left' | 'right';

export const getAnchorPosition = (element: SystemElement, anchor: Anchor) => {
  const textWidth = element.label.length * (14 * 0.6); // FONT_SIZE is 14
  const elementWidth = textWidth + 20; // PADDING is 10
  const elementHeight = 14 + 20;

  let x = element.x;
  let y = element.y;

  switch (anchor) {
    case 'top':
      x += elementWidth / 2;
      break;
    case 'bottom':
      x += elementWidth / 2;
      y += elementHeight;
      break;
    case 'left':
      y += elementHeight / 2;
      break;
    case 'right':
      x += elementWidth;
      y += elementHeight / 2;
      break;
  }
  return { x, y };
};

interface SystemElementProps {
  element: SystemElement;
  isSelected: boolean;
  onSelect: () => void;
  onUpdate: (id: string, newProps: Partial<SystemElement>) => void;
  onSetEditing: (id: string | null) => void;
  onAnchorMouseDown: (id: string, anchor: Anchor) => void;
  onAnchorMouseUp: (id: string, anchor: Anchor) => void;
}

const PADDING = 10;
const FONT_SIZE = 14;

const SystemElementComponent = ({
  element,
  isSelected,
  onSelect,
  onUpdate,
  onSetEditing,
  onAnchorMouseDown,
  onAnchorMouseUp,
}: SystemElementProps) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleDragEnd = (e: Konva.KonvaEventObject<DragEvent>) => {
    onUpdate(element.id, {
      x: e.target.x(),
      y: e.target.y(),
    });
  };

  const textWidth = element.label.length * (FONT_SIZE * 0.6);
  const elementWidth = textWidth + PADDING * 2;
  const elementHeight = FONT_SIZE + PADDING * 2;

  const anchors = {
    top: { x: elementWidth / 2, y: 0 },
    bottom: { x: elementWidth / 2, y: elementHeight },
    left: { x: 0, y: elementHeight / 2 },
    right: { x: elementWidth, y: elementHeight / 2 },
  };

  return (
    <Group
      x={element.x}
      y={element.y}
      draggable
      onDragEnd={handleDragEnd}
      onDblClick={() => onSetEditing(element.id)}
      onClick={onSelect}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Rect
        width={elementWidth}
        height={elementHeight}
        fill={element.color || '#ffffff'}
        stroke={isSelected ? '#4f80ff' : '#333333'}
        strokeWidth={isSelected ? 2 : 1}
        cornerRadius={4}
        shadowColor="rgba(0,0,0,0.3)"
        shadowBlur={isSelected ? 10 : 5}
        shadowOpacity={isSelected ? 0.6 : 0.3}
        shadowOffsetX={isSelected ? 5 : 2}
        shadowOffsetY={isSelected ? 5 : 2}
      />
      <Text
        text={element.label}
        fontSize={FONT_SIZE}
        fontFamily="sans-serif"
        fill="#333333"
        width={elementWidth}
        height={elementHeight}
        padding={PADDING}
        align="center"
        verticalAlign="middle"
      />
      {(isHovered || isSelected) &&
        Object.entries(anchors).map(([key, pos]) => (
          <Circle
            key={key}
            x={pos.x}
            y={pos.y}
            radius={5}
            fill="#4f80ff"
            stroke="#ffffff"
            strokeWidth={2}
            onMouseDown={(e) => {
              e.cancelBubble = true;
              onAnchorMouseDown(element.id, key as Anchor);
            }}
            onMouseUp={(e) => {
              e.cancelBubble = true;
              onAnchorMouseUp(element.id, key as Anchor);
            }}
          />
        ))}
    </Group>
  );
};

export default SystemElementComponent;
