import React, { useState, useCallback } from 'react';
import { Upload, FileText, AlertCircle } from 'lucide-react';

export function FileUpload({ onFileLoaded }) {
    const [isDragging, setIsDragging] = useState(false);
    const [error, setError] = useState(null);

    const handleDrag = useCallback((e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setIsDragging(true);
        } else if (e.type === 'dragleave') {
            setIsDragging(false);
        }
    }, []);

    const processFile = (file) => {
        setError(null);
        if (!file) return;

        if (file.type !== 'text/plain' && !file.name.endsWith('.txt')) {
            setError('Invalid file type. Please upload a .txt file.');
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            onFileLoaded(e.target.result);
        };
        reader.onerror = () => {
            setError('Error reading file.');
        };
        reader.readAsText(file);
    };

    const handleDrop = useCallback((e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            processFile(e.dataTransfer.files[0]);
        }
    }, []);

    const handleChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            processFile(e.target.files[0]);
        }
    };

    return (
        <div
            className={`file-upload-container ${isDragging ? 'dragging' : ''}`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
        >
            <div className="upload-content">
                <Upload size={48} className="upload-icon" />
                <h2>Upload Script</h2>
                <p>Drag and drop your .txt file here, or click to select</p>

                <label htmlFor="file-input" className="file-input-label">
                    Select File
                </label>
                <input
                    id="file-input"
                    type="file"
                    accept=".txt"
                    onChange={handleChange}
                    className="hidden-input"
                />

                {error && (
                    <div className="error-message">
                        <AlertCircle size={20} />
                        <span>{error}</span>
                    </div>
                )}
            </div>
        </div>
    );
}
