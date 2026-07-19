import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const DelayNode = ({ id, data }) => {
  const [seconds, setSeconds] = useState(data?.seconds || '1');
  return (
    <BaseNode
      title="Delay"
      inputs={[{ id: `${id}-input` }]}
      outputs={[{ id: `${id}-output` }]}
      fields={[{ label: 'Seconds', type: 'text', value: seconds, onChange: (e) => setSeconds(e.target.value) }]}
    />
  );
};