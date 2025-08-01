'use client';

import { useState } from 'react';

export default function UploadFile() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadStatus, setUploadStatus] = useState<string>('');

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    setSelectedFile(file);
    setUploadStatus('');
  };

  const handleUpload = () => {
    if (!selectedFile) {
      setUploadStatus('Please select a file first');
      return;
    }

    // Simulate upload process
    setUploadStatus('Uploading...');
    setTimeout(() => {
      setUploadStatus(`File "${selectedFile.name}" uploaded successfully!`);
    }, 1500);
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
      <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
        File Upload
      </h1>
      
      <div className="space-y-4">
        <div>
          <input
            type="file"
            onChange={handleFileChange}
            className="w-full p-3 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-400 focus:border-blue-500 focus:outline-none cursor-pointer"
            accept="*/*"
          />
        </div>

        {selectedFile && (
          <div className="bg-gray-100 p-3 rounded">
            <p className="text-sm text-gray-600">
              <strong>Selected file:</strong> {selectedFile.name}
            </p>
            <p className="text-sm text-gray-600">
              <strong>Size:</strong> {(selectedFile.size / 1024).toFixed(2)} KB
            </p>
          </div>
        )}

        <button
          onClick={handleUpload}
          disabled={!selectedFile}
          className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold py-3 px-4 rounded-lg transition duration-200"
        >
          Upload File
        </button>

        {uploadStatus && (
          <div className={`p-3 rounded ${
            uploadStatus.includes('successfully') 
              ? 'bg-green-100 text-green-700' 
              : uploadStatus.includes('Uploading') 
              ? 'bg-blue-100 text-blue-700'
              : 'bg-red-100 text-red-700'
          }`}>
            {uploadStatus}
          </div>
        )}
      </div>
    </div>
  );
}
