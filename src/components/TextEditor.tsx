import { useEffect, useRef, useState } from 'react';
import { SystemElement } from '../types';

interface TextEditorProps {
  element: SystemElement;
  onUpdate: (id: string, newProps: Partial<SystemElement>) => void;
  onClose: () => void;
  // We need stage info to correctly position the textarea
  stage: { x: number; y: number; scale: number; };
}

// Estimate dimensions based on the element component's logic
const PADDING = 10;
const FONT_SIZE = 14;

export const TextEditor = ({ element, onUpdate, onClose, stage }: TextEditorProps) => {
  const [text, setText] = useState(element.label);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Focus the textarea on mount
  useEffect(() => {
    textareaRef.current?.focus();
    textareaRef.current?.select();
  }, []);

  const handleBlur = () => {
    onUpdate(element.id, { label: text });
    onClose();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleBlur();
    }
    if (e.key === 'Escape') {
      onClose();
    }
  };

  const textWidth = element.label.length * (FONT_SIZE * 0.6);
  const elementWidth = textWidth + PADDING * 2;
  const elementHeight = FONT_SIZE + PADDING * 2;

  // Calculate position on the page
  const style: React.CSSProperties = {
    position: 'absolute',
    left: `${element.x * stage.scale + stage.x}px`,
    top: `${element.y * stage.scale + stage.y}px`,
    width: `${elementWidth * stage.scale}px`,
    height: `${elementHeight * stage.scale}px`,
    border: '1px solid #4f80ff',
    transformOrigin: 'top left',
    margin: 0,
    padding: `${PADDING * stage.scale}px`,
    fontSize: `${FONT_SIZE * stage.scale}px`,
    lineHeight: 1,
    fontFamily: 'sans-serif',
    textAlign: 'center',
    resize: 'none',
    overflow: 'hidden',
    boxSizing: 'border-box',
  };

  return (
    <textarea
      ref={textareaRef}
      style={style}
      value={text}
      onChange={(e) => setText(e.target.value)}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
    />
  );
};
