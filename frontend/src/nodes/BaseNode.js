import { Handle, Position } from 'reactflow';
import './BaseNode.css';

export const BaseNode = ({
  title,
  inputs = [],    // [{ id, style? }]
  outputs = [],   // [{ id, style? }]
  fields = [],    // [{ label, type: 'text'|'select'|'textarea', value, onChange, options?, rows? }]
  children,
  width = 220,
  minHeight = 90,
}) => {
  return (
    <div className="base-node" style={{ width, minHeight }}>
      {inputs.map((input, i) => (
        <Handle
          key={input.id}
          type="target"
          position={Position.Left}
          id={input.id}
          style={input.style || { top: `${((i + 1) / (inputs.length + 1)) * 100}%` }}
          className="base-node-handle"
        />
      ))}

      <div className="base-node-header">{title}</div>

      <div className="base-node-body">
        {fields.map((field, i) => (
          <label key={i} className="base-node-field">
            <span className="base-node-field-label">{field.label}</span>
            {field.type === 'select' ? (
              <select value={field.value} onChange={field.onChange}>
                {field.options.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            ) : field.type === 'textarea' ? (
              <textarea value={field.value} onChange={field.onChange} rows={field.rows || 2} />
            ) : (
              <input type="text" value={field.value} onChange={field.onChange} />
            )}
          </label>
        ))}
        {children}
      </div>

      {outputs.map((output, i) => (
        <Handle
          key={output.id}
          type="source"
          position={Position.Right}
          id={output.id}
          style={output.style || { top: `${((i + 1) / (outputs.length + 1)) * 100}%` }}
          className="base-node-handle"
        />
      ))}
    </div>
  );
};