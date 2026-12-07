import React, { useEffect } from 'react';
import { X, Download, ExternalLink, Award, ArrowLeft } from 'lucide-react';

export default function CertificateModal({ certificate, isOpen, onClose }) {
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

  if (!isOpen || !certificate) return null;

  // Extract filename for download attribute
  const fileName = certificate.credentialUrl.split('/').pop() || 'certificate.pdf';

  return (
    <div className="resume-modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="resume-modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Modal Top Bar */}
        <div className="resume-modal-header">
          <div className="resume-header-title">
            <div className="resume-pdf-badge" style={{ background: 'rgba(16, 185, 129, 0.12)', color: '#10b981' }}>
              <Award size={18} />
            </div>
            <div>
              <h3>{certificate.title}</h3>
              <p>
                {certificate.issuer} {certificate.badge ? `• ${certificate.badge}` : ''}
              </p>
            </div>
          </div>

          <div className="resume-header-actions">
            {/* Download Button */}
            <a
              href={certificate.credentialUrl}
              download={fileName}
              className="resume-btn-action download"
              title="Download Certificate PDF"
            >
              <Download size={15} />
              <span>Download</span>
            </a>

            {/* Open in New Tab Button */}
            <a
              href={certificate.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="resume-btn-action external"
              title="Open in new tab"
            >
              <ExternalLink size={15} />
              <span>New Tab</span>
            </a>

            {/* Back to Website / Close Button */}
            <button
              type="button"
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
            data={`${certificate.credentialUrl}#toolbar=1`}
            type="application/pdf"
            className="resume-pdf-iframe"
          >
            <iframe
              src={`${certificate.credentialUrl}#toolbar=1`}
              title={certificate.title}
              className="resume-pdf-iframe"
            />
          </object>
        </div>
      </div>
    </div>
  );
}
