import { Line } from 'react-konva';
import { Connector, SystemElement } from '../types';
import { getAnchorPosition } from './SystemElement';

interface ConnectorComponentProps {
  connector: Connector;
  elements: SystemElement[];
}

export const ConnectorComponent = ({ connector, elements }: ConnectorComponentProps) => {
  const fromElement = elements.find(el => el.id === connector.from.elementId);
  const toElement = elements.find(el => el.id === connector.to.elementId);

  if (!fromElement || !toElement) {
    return null; // Don't render if elements are not found
  }

  const fromPoint = getAnchorPosition(fromElement, connector.from.anchor);
  const toPoint = getAnchorPosition(toElement, connector.to.anchor);

  const points = [fromPoint.x, fromPoint.y, toPoint.x, toPoint.y];

  const dashStyle = {
    'solid': [],
    'dashed': [10, 5],
    'dotted': [2, 5],
  };

  return (
    <Line
      points={points}
      stroke="#333"
      strokeWidth={2}
      dash={dashStyle[connector.style]}
    />
  );
};
