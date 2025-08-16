export interface SystemElement {
  id:string;
  x: number;
  y: number;
  type: string;
  label: string;
  color?: string;
}

export type ConnectorStyle = 'solid' | 'dashed' | 'dotted';

export interface Connector {
  id: string;
  from: {
    elementId: string;
    anchor: 'top' | 'bottom' | 'left' | 'right';
  };
  to: {
    elementId: string;
    anchor: 'top' | 'bottom' | 'left' | 'right';
  };
  style: ConnectorStyle;
}
