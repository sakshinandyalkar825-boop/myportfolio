import React, { useEffect } from 'react';
import { X, Download, ExternalLink, FileText, ArrowLeft } from 'lucide-react';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;

    // Handle Escape key to close modal
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="resume-modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="resume-modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Modal Top Bar */}
        <div className="resume-modal-header">
          <div className="resume-header-title">
            <div className="resume-pdf-badge">
              <FileText size={16} />
            </div>
            <div>
              <h3>Sakshi Sanjay Nandyalkar</h3>
              <p>Full Stack Web Developer • Resume.pdf</p>
            </div>
          </div>

          <div className="resume-header-actions">
            {/* Download Button */}
            <a
              href="/Sakshi_Nandyalkar_Resume.pdf"
              download="Sakshi_Nandyalkar_Resume.pdf"
              className="resume-btn-action download"
              title="Download Resume PDF"
            >
              <Download size={15} />
              <span>Download</span>
            </a>

            {/* Open in New Tab Button */}
            <a
              href="/Sakshi_Nandyalkar_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="resume-btn-action external"
              title="Open PDF in new tab"
            >
              <ExternalLink size={15} />
              <span>New Tab</span>
            </a>

            {/* Back to Website / Close Button */}
            <button
              className="resume-btn-close"
              onClick={onClose}
              title="Close & Back to Website (Esc)"
            >
              <ArrowLeft size={15} />
              <span>Back to Website</span>
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Modal PDF Viewer Body */}
        <div className="resume-modal-body">
          <object
            data="/Sakshi_Nandyalkar_Resume.pdf#toolbar=1"
            type="application/pdf"
            className="resume-pdf-iframe"
          >
            <iframe
              src="/Sakshi_Nandyalkar_Resume.pdf#toolbar=1"
              title="Sakshi Nandyalkar Resume"
              className="resume-pdf-iframe"
            />
          </object>
        </div>
      </div>
    </div>
  );
}
