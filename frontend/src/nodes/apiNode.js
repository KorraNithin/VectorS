import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const APINode = ({ id, data }) => {
  const [url, setUrl] = useState(data?.url || '');
  const [method, setMethod] = useState(data?.method || 'GET');
  return (
    <BaseNode
      title="API Call"
      inputs={[{ id: `${id}-body` }]}
      outputs={[{ id: `${id}-response` }]}
      fields={[
        { label: 'URL', type: 'text', value: url, onChange: (e) => setUrl(e.target.value) },
        { label: 'Method', type: 'select', value: method, options: ['GET', 'POST', 'PUT', 'DELETE'], onChange: (e) => setMethod(e.target.value) },
      ]}
    />
  );
};