import { useState, useEffect, useMemo, useRef } from 'react';
import { Handle, Position } from 'reactflow';
import './textNode.css';

// Matches {{ variableName }} where variableName is a valid JS identifier
const VARIABLE_REGEX = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const textareaRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 220, height: 90 });

  // Extract unique variable names from the text
  const variables = useMemo(() => {
    const matches = [...currText.matchAll(VARIABLE_REGEX)];
    const unique = [...new Set(matches.map((m) => m[1]))];
    return unique;
  }, [currText]);

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  // Auto-resize based on textarea content
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      const scrollHeight = textareaRef.current.scrollHeight;
      textareaRef.current.style.height = `${scrollHeight}px`;

      // Grow width slightly based on longest line, capped
      const lines = currText.split('\n');
      const longestLine = Math.max(...lines.map((l) => l.length), 10);
      const newWidth = Math.min(Math.max(220, longestLine * 7 + 40), 420);

      // Height also accounts for the variable handles row + header + padding
      const baseHeight = 90 + scrollHeight - 30;
      const newHeight = Math.max(baseHeight, 90);

      setDimensions({ width: newWidth, height: newHeight });
    }
  }, [currText]);

  return (
    <div className="text-node" style={{ width: dimensions.width, minHeight: dimensions.height }}>
      {variables.map((varName, i) => (
        <Handle
          key={varName}
          type="target"
          position={Position.Left}
          id={`${id}-${varName}`}
          className="base-node-handle"
          style={{ top: `${((i + 1) / (variables.length + 1)) * 100}%` }}
        />
      ))}

      <div className="base-node-header">Text</div>

      <div className="base-node-body">
        <label className="base-node-field">
          <span className="base-node-field-label">Text</span>
          <textarea
            ref={textareaRef}
            className="text-node-textarea"
            value={currText}
            onChange={handleTextChange}
            rows={1}
          />
        </label>
      </div>

      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
        className="base-node-handle"
      />
    </div>
  );
};