'use client';

import { useState } from 'react';

type UploadStatus = 'idle' | 'uploading' | 'success' | 'error';

export default function UploadFile() {
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [uploadStatus, setUploadStatus] = useState<UploadStatus>('idle');

    function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
        if ( event.target.files ) {
    setSelectedFile(event.target.files[0]);
        }
    }

    function handleUpload() {
        if (!selectedFile) return;
        setUploadStatus("uploading");

        setUploadStatus('uploading');

        // Simulate an upload process
        setTimeout(() => {
            setUploadStatus('success');
            console.log(`File "${selectedFile.name}" uploaded successfully!`);
        }, 1500);
    }
    
  return(
    <div>
        <h1>Upload File</h1>
        <div>
            <input type="file" onChange={handleFileChange}/>
            {selectedFile && (
            <div>
                <p>
                <strong>Selected file:</strong> {selectedFile.name}
                </p>
                <p>
                <strong>Size:</strong> {(selectedFile.size / 1024).toFixed(2)} KB
                </p>
                <p>
                    <strong>Type:</strong> {selectedFile.type} 
                </p>
            </div>
            )}    
        </div>
        <div>
            {selectedFile && uploadStatus !== 'uploading' && <button> Upload</button>}
        </div>
    </div>
  );
}
