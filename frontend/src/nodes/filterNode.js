import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const FilterNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data?.condition || 'contains');
  return (
    <BaseNode
      title="Filter"
      inputs={[{ id: `${id}-input` }]}
      outputs={[{ id: `${id}-output` }]}
      fields={[{ label: 'Condition', type: 'select', value: condition, options: ['contains', 'equals', 'greater than', 'less than'], onChange: (e) => setCondition(e.target.value) }]}
    />
  );
};