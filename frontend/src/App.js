import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';
import { ClearButton } from './clearButton';
import './App.css';

function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <h1 className="app-title">Pipeline Builder</h1>
      </header>
      <PipelineToolbar />
      <PipelineUI />
      <div className="action-bar">
        <SubmitButton />
        <ClearButton />
      </div>
    </div>
  );
}

export default App;