import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const MathNode = ({ id, data }) => {
  const [operation, setOperation] = useState(data?.operation || 'add');
  return (
    <BaseNode
      title="Math"
      inputs={[{ id: `${id}-a`, style: { top: '33%' } }, { id: `${id}-b`, style: { top: '66%' } }]}
      outputs={[{ id: `${id}-result` }]}
      fields={[{ label: 'Operation', type: 'select', value: operation, options: ['add', 'subtract', 'multiply', 'divide'], onChange: (e) => setOperation(e.target.value) }]}
    />
  );
};