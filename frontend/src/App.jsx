import React, { useState } from 'react';
import UploadPage from './pages/UploadPage';
import GraphPage from './pages/GraphPage';

function App() {
  const [graphData, setGraphData] = useState(null);

  const handleUploadSuccess = (data) => {
    setGraphData(data);
  };

  const handleReset = () => {
    setGraphData(null);
  };

  return (
    <div className="min-h-screen w-full bg-background">
      {!graphData ? (
        <UploadPage onUploadSuccess={handleUploadSuccess} />
      ) : (
        <GraphPage data={graphData} onReset={handleReset} />
      )}
    </div>
  );
}

export default App;
