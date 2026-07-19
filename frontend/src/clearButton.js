import { useStore } from './store';
import './clearButton.css';

export const ClearButton = () => {
  const clearPipeline = useStore((state) => state.clearPipeline);

  const handleClear = () => {
    if (window.confirm('Clear the entire pipeline? This cannot be undone.')) {
      clearPipeline();
    }
  };

  return (
    <button type="button" className="clear-button" onClick={handleClear}>
      Clear Pipeline
    </button>
  );
};