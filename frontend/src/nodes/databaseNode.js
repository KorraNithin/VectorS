import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const DatabaseNode = ({ id, data }) => {
  const [table, setTable] = useState(data?.table || '');
  const [operation, setOperation] = useState(data?.operation || 'select');
  return (
    <BaseNode
      title="Database"
      inputs={[{ id: `${id}-query` }]}
      outputs={[{ id: `${id}-rows` }]}
      fields={[
        { label: 'Table', type: 'text', value: table, onChange: (e) => setTable(e.target.value) },
        { label: 'Operation', type: 'select', value: operation, options: ['select', 'insert', 'update', 'delete'], onChange: (e) => setOperation(e.target.value) },
      ]}
    />
  );
};