import React, { useState } from 'react';
import { X, Upload, Video, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './UploadModal.css';

const UploadModal = ({ isOpen, onClose, onUpload }) => {
  const [description, setDescription] = useState('');
  const [file, setFile] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (description && file) {
      onUpload({ description, file });
      onClose();
      setDescription('');
      setFile(null);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="modal-overlay">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0"
            style={{ position: 'absolute', inset: 0 }}
          />
          
          <div className="modal-content">
            <div className="modal-header">
              <h2>Create New Post</h2>
              <button onClick={onClose} className="close-btn">
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="modal-form">
              {!file ? (
                <div 
                  className="file-dropzone"
                  onClick={() => document.getElementById('file-upload').click()}
                >
                  <div className="upload-icon-circle">
                    <Video size={32} />
                  </div>
                  <div className="dropzone-text">
                    <span className="main">Select video to upload</span>
                    <span className="sub">Or drag and drop a file</span>
                  </div>
                  <input 
                    id="file-upload"
                    type="file" 
                    accept="video/*" 
                    className="hidden"
                    style={{ display: 'none' }}
                    onChange={(e) => setFile(e.target.files[0])}
                  />
                  <button type="button" className="submit-btn" style={{ width: 'auto', padding: '10px 24px' }}>
                    Select File
                  </button>
                </div>
              ) : (
                <div className="file-row">
                  <div className="file-icon">
                    <Video size={24} />
                  </div>
                  <div className="file-info">
                    <p>{file.name}</p>
                    <span>{(file.size / 1024 / 1024).toFixed(2)} MB</span>
                  </div>
                  <button type="button" onClick={() => setFile(null)} className="remove-file">
                    Remove
                  </button>
                </div>
              )}

              <div className="form-group">
                <label>Description / Blog Content</label>
                <textarea 
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Share the story behind this video..."
                  className="form-textarea"
                />
              </div>

              <button 
                type="submit"
                disabled={!description || !file}
                className="submit-btn"
              >
                Share Post
              </button>
            </form>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default UploadModal;
