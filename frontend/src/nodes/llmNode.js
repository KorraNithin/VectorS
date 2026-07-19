import { BaseNode } from './BaseNode';

export const LLMNode = ({ id }) => {
  return (
    <BaseNode
      title="LLM"
      inputs={[
        { id: `${id}-system`, style: { top: '33%' } },
        { id: `${id}-prompt`, style: { top: '66%' } },
      ]}
      outputs={[{ id: `${id}-response` }]}
    >
      <p className="base-node-description">This is an LLM.</p>
    </BaseNode>
  );
};