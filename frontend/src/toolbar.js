import { DraggableNode } from './draggableNode';
import './toolbar.css';

export const PipelineToolbar = () => {
  return (
    <div className="toolbar-container">
      <div className="toolbar-nodes">
        <DraggableNode type='customInput' label='Input' />
        <DraggableNode type='llm' label='LLM' />
        <DraggableNode type='customOutput' label='Output' />
        <DraggableNode type='text' label='Text' />
        <DraggableNode type='math' label='Math' />
        <DraggableNode type='filter' label='Filter' />
        <DraggableNode type='api' label='API Call' />
        <DraggableNode type='delay' label='Delay' />
        <DraggableNode type='database' label='Database' />
      </div>
    </div>
  );
};