import React, { useState } from 'react';
import { Award, Sparkles, ExternalLink, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import CertificateModal from './CertificateModal';

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState(null);

  const certList = Array.isArray(portfolioData.certifications)
    ? portfolioData.certifications
    : portfolioData.certifications?.list || [];

  return (
    <section className="section" id="certifications">
      <div className="container">
        <div className="section-label">
          <Sparkles size={14} /> CERTIFICATIONS & CREDENTIALS
        </div>

        <div className="section-header">
          <h2 className="section-title">
            Continuous <span>learning & growth.</span>
          </h2>
          <p className="section-subtitle">
            Industry accredited courses, hands-on technical certifications, and specialized software training.
          </p>
        </div>

        <div className="cert-grid">
          {certList.map((cert, idx) => (
            <div className="cert-card" key={idx}>
              <div className="cert-card-top-bar">
                <div className="cert-icon-wrapper">
                  <Award size={22} />
                </div>
                {cert.credentialUrl ? (
                  <span className="cert-verified-pill">
                    <CheckCircle2 size={12} /> Verified Credential
                  </span>
                ) : (
                  <span className="cert-course-pill">Accredited Study</span>
                )}
              </div>

              <div className="cert-content">
                <h4>{cert.title}</h4>
                <div className="cert-issuer">
                  {cert.issuer} {cert.badge ? `• ${cert.badge}` : ''}
                </div>
                <p className="cert-desc">{cert.desc || cert.description}</p>

                {cert.credentialUrl && (
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="cert-verify-link"
                    title={`View ${cert.title} Certificate`}
                  >
                    <span>View Certificate</span>
                    <ExternalLink size={12} />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive In-Page Certificate Viewer Modal */}
      <CertificateModal
        certificate={selectedCert}
        isOpen={Boolean(selectedCert)}
        onClose={() => setSelectedCert(null)}
      />
    </section>
  );
}
