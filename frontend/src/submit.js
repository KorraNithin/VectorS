import { useState } from 'react';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';
import './submit.css';

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
});

export const SubmitButton = () => {
  const { nodes, edges } = useStore(selector, shallow);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async () => {
    try {
      const formData = new FormData();
      formData.append('pipeline', JSON.stringify({ nodes, edges }));

      const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';
// ...
const response = await fetch(`${API_URL}/pipelines/parse`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Server responded with ${response.status}`);
      }

      const data = await response.json();
      setResult(data);
      setError(null);
    } catch (err) {
      console.error('Error submitting pipeline:', err);
      setError('Failed to submit pipeline. Is the backend running?');
      setResult(null);
    }
  };

  const closeModal = () => {
    setResult(null);
    setError(null);
  };

  return (
    <>
      <div className="submit-container">
        <button type="button" className="submit-button" onClick={handleSubmit}>
          Submit Pipeline
        </button>
      </div>

      {(result || error) && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            {error ? (
              <>
                <div className="modal-icon modal-icon-error">✕</div>
                <h2 className="modal-title">Submission Failed</h2>
                <p className="modal-error-text">{error}</p>
              </>
            ) : (
              <>
                <div className={`modal-icon ${result.is_dag ? 'modal-icon-success' : 'modal-icon-error'}`}>
                  {result.is_dag ? '✓' : '✕'}
                </div>
                <h2 className="modal-title">Pipeline Analysis</h2>
                <div className="modal-stats">
                  <div className="modal-stat-row">
                    <span className="modal-stat-label">Nodes</span>
                    <span className="modal-stat-value">{result.num_nodes}</span>
                  </div>
                  <div className="modal-stat-row">
                    <span className="modal-stat-label">Edges</span>
                    <span className="modal-stat-value">{result.num_edges}</span>
                  </div>
                  <div className="modal-stat-row">
                    <span className="modal-stat-label">Is DAG</span>
                    <span className={`modal-stat-value ${result.is_dag ? 'text-success' : 'text-error'}`}>
                      {result.is_dag ? 'Yes' : 'No'}
                    </span>
                  </div>
                </div>
              </>
            )}
            <button className="modal-close-button" onClick={closeModal}>
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};