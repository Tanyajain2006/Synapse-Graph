import React, { useState } from 'react';
import { Upload, FileText, Loader2 } from 'lucide-react';
import { uploadSyllabus } from '../services/api';

const UploadPage = ({ onUploadSuccess }) => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.type === 'application/pdf') {
      setFile(selectedFile);
      setError('');
    } else {
      setFile(null);
      setError('Please select a valid PDF file.');
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    setError('');
    try {
      const graphData = await uploadSyllabus(file);
      onUploadSuccess(graphData);
    } catch (err) {
      setError('Failed to process syllabus. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-background">
      <div className="w-full max-w-md p-8 rounded-2xl bg-secondary shadow-xl border border-gray-800">
        <h1 className="text-3xl font-bold mb-2 text-primary text-center">Synapse</h1>
        <p className="text-gray-400 text-center mb-8">
          Upload your syllabus to generate an interactive topic dependency graph.
        </p>

        <div 
          className={`border-2 border-dashed rounded-xl p-10 flex flex-col items-center justify-center transition-all cursor-pointer ${
            file ? 'border-primary bg-primary/5' : 'border-gray-700 hover:border-gray-500'
          }`}
          onClick={() => document.getElementById('file-upload').click()}
        >
          {file ? (
            <>
              <FileText className="w-12 h-12 text-primary mb-4" />
              <span className="text-sm font-medium text-gray-200">{file.name}</span>
            </>
          ) : (
            <>
              <Upload className="w-12 h-12 text-gray-500 mb-4" />
              <span className="text-sm text-gray-400 text-center">
                Click to browse or drag and drop PDF
              </span>
            </>
          )}
          <input 
            id="file-upload" 
            type="file" 
            className="hidden" 
            accept=".pdf" 
            onChange={handleFileChange} 
          />
        </div>

        {error && <p className="text-red-500 text-sm mt-4 text-center">{error}</p>}

        <button
          onClick={handleUpload}
          disabled={!file || loading}
          className={`w-full mt-8 py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 ${
            !file || loading 
              ? 'bg-gray-700 text-gray-400 cursor-not-allowed' 
              : 'bg-primary hover:bg-blue-600 text-white shadow-lg shadow-blue-500/20'
          }`}
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Processing...
            </>
          ) : (
            'Generate Graph'
          )}
        </button>
      </div>
      
      <div className="mt-12 text-center text-gray-500 max-w-lg">
        <p className="text-sm">
          Powered by NLP and Graph Traversal. Synapse helps you identify prerequisite knowledge for complex academic topics.
        </p>
      </div>
    </div>
  );
};

export default UploadPage;
