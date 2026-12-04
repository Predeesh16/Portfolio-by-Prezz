import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import StatusRow from '../components/StatusRow';
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  ExternalLink,
  X,
  Eye,
  Download,
  Maximize2,
  Folder,
  FolderOpen,
  ZoomIn,
  Layers,
  FileText,
  ScrollText
} from 'lucide-react';
import { CERTIFICATES_DATA } from '../data/certificates';
import { STACK_WORKS } from '../data/stackWorks';

export default function About({ onNavigate }) {
  const [selectedCert, setSelectedCert] = useState(null);
  const [selectedStack, setSelectedStack] = useState(null);
  const [selectedFolder, setSelectedFolder] = useState(null);
  const [pdfViewerItem, setPdfViewerItem] = useState(null);
  const [lightboxState, setLightboxState] = useState(null); // { items: [], index: number }
  const stackDialogRef = useRef(null);

  // Keyboard navigation & Escape close
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (lightboxState) {
          setLightboxState(null);
        } else if (pdfViewerItem) {
          setPdfViewerItem(null);
        } else if (selectedFolder) {
          setSelectedFolder(null);
        } else if (selectedStack) {
          setSelectedStack(null);
        } else {
          setSelectedCert(null);
        }
        return;
      }

      if (lightboxState && lightboxState.items.length > 1) {
        if (e.key === 'ArrowRight') {
          setLightboxState((prev) =>
            prev ? { ...prev, index: (prev.index + 1) % prev.items.length } : null
          );
        } else if (e.key === 'ArrowLeft') {
          setLightboxState((prev) =>
            prev
              ? { ...prev, index: (prev.index - 1 + prev.items.length) % prev.items.length }
              : null
          );
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxState, pdfViewerItem, selectedFolder, selectedStack]);

  // Lock body scroll when any modal is open
  useEffect(() => {
    if (selectedCert || selectedStack || pdfViewerItem || lightboxState) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedCert, selectedStack, pdfViewerItem, lightboxState]);

  const handleOpenStack = (stack) => {
    setSelectedStack(stack);
    setSelectedFolder(null);
    setPdfViewerItem(null);
  };

  const handleOpenFolder = (folder) => {
    setSelectedFolder(folder);
    if (stackDialogRef.current) {
      stackDialogRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const getStackSummary = (stack) => {
    if (!stack.items || stack.items.length === 0) return 'coming soon';
    const folders = stack.items.filter((i) => i.type === 'folder');
    const pdfs = stack.items.filter((i) => i.type === 'pdf');
    const designs = stack.items.filter((i) => i.type === 'design');
    const totalFrames = folders.reduce((acc, f) => acc + (f.frames?.length || 0), 0);

    if (folders.length > 0 && pdfs.length === 0 && designs.length === 0) {
      return `${folders.length} ${folders.length === 1 ? 'folder' : 'folders'} · ${totalFrames} frames`;
    }
    if (pdfs.length > 0 && designs.length > 0) {
      return `${pdfs.length} ${pdfs.length === 1 ? 'PDF' : 'PDFs'} · ${designs.length} designs`;
    }
    const totalWorks = designs.length + pdfs.length + totalFrames;
    return `${totalWorks} ${totalWorks === 1 ? 'design' : 'designs'}`;
  };

  return (
    <div className="about-page page-enter">
      <div className="page-container">
        <StatusRow />

        <div className="about-hero">
          <div className="section-label">.about</div>
          <h1 className="about-headline">
            i'm a designer, maker, nomad, and coffee lover obsessed with the world of digital
          </h1>

          {/* Key Stats Grid */}
          <div className="stats-grid">
            <div className="stat-card">
              <span className="stat-label">.experience</span>
              <span className="stat-value">01 year</span>
            </div>
            <div className="stat-card">
              <span className="stat-label">.location</span>
              <span className="stat-value">Tiruppur</span>
            </div>
            <div className="stat-card">
              <span className="stat-label">.freelance</span>
              <span className="stat-value">
                <span className="status-pulse-dot" style={{ display: 'inline-block' }} />
                <span>Available</span>
              </span>
            </div>
          </div>
        </div>

        {/* Hello & Bio Section */}
        <section className="about-preview-section" style={{ borderTop: 'none', paddingTop: 0 }}>
          <div className="section-label">.hello</div>
          <div className="about-preview-grid">
            <div className="about-preview-text-col">
              <p className="about-manifesto-text">
                I’m a creative UI/UX designer and developer passionate about creating modern, simple, and user-friendly digital experiences with a focus on creativity, usability, and innovation.
              </p>
              <p style={{ color: 'var(--text-muted)', fontSize: '18px', lineHeight: '1.7', marginBottom: '32px' }}>
                Specializing in bridging the boundary between high-impact aesthetic design and robust frontend engineering. From initial product strategy and interactive prototypes to pixel-perfect deployment with smooth transitions and spring physics.
              </p>

              {/* Resume Download / View Action Bar */}
              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '32px' }}>
                <a
                  href="./Predeesh_Resume.pdf"
                  download="Predeesh_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                >
                  <Download size={16} />
                  <span>download resume</span>
                </a>
                <a
                  href="./Predeesh_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                  style={{ opacity: 0.85 }}
                >
                  <Eye size={16} />
                  <span>view cv</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            <div className="about-preview-media-col">
              <div className="about-portrait-card">
                <img
                  src="./assets/predeesh.jpeg"
                  alt="Predeesh portrait"
                  onError={(e) => {
                    e.target.src = 'https://framerusercontent.com/images/G5BlESrjVenOqX6zSN60EJAA.jpeg';
                  }}
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Tech Stack Section */}
        <section className="stack-section">
          <div className="stack-header-row">
            <div className="section-label" style={{ marginBottom: 0 }}>.stack</div>
            <span className="stack-hint-label">click any tool to view designs</span>
          </div>

          <div className="stack-grid">
            {STACK_WORKS.map((stack) => {
              const hasWorks = stack.items && stack.items.length > 0;
              return (
                <div
                  key={stack.id}
                  role="button"
                  tabIndex={0}
                  className={`stack-card-item stack-card-interactive ${hasWorks ? 'has-works' : ''}`}
                  onClick={() => handleOpenStack(stack)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleOpenStack(stack);
                    }
                  }}
                  aria-label={`View ${stack.name} designs`}
                >
                  <div className="stack-card-main">
                    <div className="stack-icon">
                      <img
                        src={stack.icon}
                        alt={stack.name}
                        onError={(e) => {
                          if (stack.fallbackIcon && e.target.src !== stack.fallbackIcon) {
                            e.target.src = stack.fallbackIcon;
                          }
                        }}
                      />
                    </div>
                    <div className="stack-info-col">
                      <div className="stack-info-title">{stack.name}</div>
                      <div className="stack-info-role">{stack.role}</div>
                    </div>
                  </div>

                  <div className="stack-card-action-row">
                    <span className={`stack-count-pill ${hasWorks ? 'active' : ''}`}>
                      {getStackSummary(stack)}
                    </span>
                    <span className="stack-open-arrow">
                      <ArrowUpRight size={15} />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Certificates Section */}
        <section className="certificates-section">
          <div className="section-label">.certificates</div>
          <div className="certificates-header">
            <h2 className="certificates-headline">
              verified certifications & specialized credentials
            </h2>
            <p className="certificates-subheadline">
              Accredited qualifications across Artificial Intelligence, Data Science, Front-End Development, modern CSS layouts, and C programming fundamentals.
            </p>
          </div>

          <div className="certificates-grid">
            {CERTIFICATES_DATA.map((cert) => (
              <div
                key={cert.id}
                className="cert-card"
                onClick={() => setSelectedCert(cert)}
              >
                <div className="cert-card-top">
                  <div className="cert-issuer-badge">
                    <span className="cert-issuer-dot" style={{ backgroundColor: cert.badgeColor }} />
                    <span className="cert-issuer-name">{cert.issuer}</span>
                  </div>
                  <span className="cert-year-tag">{cert.year}</span>
                </div>

                {/* Certificate Visual Thumbnail */}
                <div className="cert-card-thumb-container">
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="cert-card-thumb-img"
                    loading="lazy"
                  />
                  <div className="cert-card-thumb-overlay">
                    <div className="cert-thumb-view-badge">
                      <Eye size={13} />
                      <span>Click to view certificate</span>
                    </div>
                  </div>
                </div>

                <h3 className="cert-title">{cert.title}</h3>
                <p className="cert-desc">{cert.description}</p>

                <div className="cert-skills-wrap">
                  {cert.skills.map((skill, sIdx) => (
                    <span key={sIdx} className="cert-skill-pill">
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="cert-footer-row">
                  <div className="cert-id-tag">
                    <CheckCircle2 size={13} color="#22c55e" />
                    <span>ID: {cert.credentialId}</span>
                  </div>
                  <button
                    className="cert-view-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedCert(cert);
                    }}
                  >
                    <span>view certificate</span>
                    <ArrowUpRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Say Hello CTA */}
        <section className="say-hello-section">
          <div className="section-label">.say hello</div>
          <h2 className="say-hello-heading">
            i'm open for freelance projects, feel free to email me to see how can we collaborate
          </h2>
          <button
            className="btn-outline"
            onClick={() => {
              onNavigate('contact');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <span>contact me</span>
            <ArrowUpRight size={16} />
          </button>
        </section>
      </div>

      {/* Interactive Certificate Verification Modal */}
      {selectedCert &&
        createPortal(
          <div className="cert-modal-backdrop" onClick={() => setSelectedCert(null)}>
          <div className="cert-modal-dialog" onClick={(e) => e.stopPropagation()}>
            <button
              className="cert-modal-close"
              onClick={() => setSelectedCert(null)}
              aria-label="Close certificate modal"
            >
              <X size={20} />
            </button>

            <div className="cert-modal-header">
              <div className="cert-modal-badge-group">
                <div className="cert-seal-icon">
                  <Award size={28} color={selectedCert.badgeColor} />
                </div>
                <div>
                  <div className="cert-verified-status">
                    <span className="verified-pulse-dot" />
                    <span>Verified Credential</span>
                  </div>
                  <div className="cert-modal-org-label">{selectedCert.issuer}</div>
                </div>
              </div>

              <div className="cert-modal-header-actions">
                <a
                  href={selectedCert.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cert-modal-action-link"
                  title="Open full image in new tab"
                >
                  <Maximize2 size={14} />
                  <span>Full Size</span>
                </a>
                <a
                  href={selectedCert.image}
                  download={`Certificate_${selectedCert.id}`}
                  className="cert-modal-action-link"
                  title="Download Certificate"
                >
                  <Download size={14} />
                  <span>Download</span>
                </a>
              </div>
            </div>

            {/* Prominent High-Resolution Certificate Document Preview */}
            <div className="cert-modal-preview-stage">
              <div className="cert-image-frame">
                <img
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  className="cert-modal-full-img"
                  onClick={() => window.open(selectedCert.image, '_blank')}
                  title="Click to view full image in a new tab"
                />
                <div className="cert-frame-hover-hint">
                  <Maximize2 size={14} />
                  <span>Click image to expand in new tab</span>
                </div>
              </div>
            </div>

            <div className="cert-modal-body">
              <span className="cert-modal-recipient">Awarded to: {selectedCert.recipient}</span>
              <h2 className="cert-modal-title">{selectedCert.title}</h2>
              <div className="cert-modal-issuer-row">
                <span>Issued by <strong>{selectedCert.issuer}</strong></span>
                <span>•</span>
                <span>Date: <strong>{selectedCert.date || selectedCert.year}</strong></span>
              </div>

              <p className="cert-modal-desc">{selectedCert.description}</p>

              <div className="cert-modal-meta-box">
                <div>
                  <div className="meta-box-label">credential id / code</div>
                  <div className="meta-box-val">{selectedCert.credentialId}</div>
                </div>
                <div>
                  <div className="meta-box-label">verification status</div>
                  <div className="meta-box-val" style={{ color: '#22c55e' }}>Active & Authenticated</div>
                </div>
              </div>

              <div className="cert-modal-skills">
                <div className="meta-box-label" style={{ marginBottom: '8px' }}>skills & competencies validated</div>
                <div className="cert-skills-wrap">
                  {selectedCert.skills.map((sk, idx) => (
                    <span key={idx} className="cert-skill-pill">
                      {sk}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="cert-modal-footer">
              <a
                href={selectedCert.image}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
                style={{ width: '100%', justifyContent: 'center', gap: '8px' }}
              >
                <span>view full certificate document</span>
                <ExternalLink size={15} />
              </a>
            </div>
          </div>
        </div>,
          document.body
        )}

      {/* Interactive Tech Stack Designs Showcase Modal */}
      {selectedStack &&
        createPortal(
          <div
            className="cert-modal-backdrop"
            onClick={() => {
              setSelectedStack(null);
              setSelectedFolder(null);
            }}
          >
          <div
            ref={stackDialogRef}
            className="stack-modal-dialog"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedStack.name} Showcase`}
          >
            <button
              className="cert-modal-close"
              onClick={() => {
                setSelectedStack(null);
                setSelectedFolder(null);
              }}
              aria-label="Close stack showcase"
            >
              <X size={20} />
            </button>

            {/* Modal Header */}
            <div className="stack-modal-header">
              {selectedFolder ? (
                <div className="stack-modal-breadcrumb-wrap">
                  <button
                    className="stack-back-btn"
                    onClick={() => setSelectedFolder(null)}
                  >
                    <ArrowLeft size={15} />
                    <span>back to {selectedStack.name}</span>
                  </button>
                  <div className="stack-folder-title-row">
                    <div
                      className="stack-folder-badge-icon"
                      style={{ color: selectedStack.accentColor }}
                    >
                      <FolderOpen size={20} />
                    </div>
                    <div>
                      <h2 className="stack-modal-title">{selectedFolder.title}</h2>
                      <p className="stack-modal-subtitle">
                        {selectedFolder.subtitle} · {selectedFolder.frames.length} UI frames
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="stack-modal-tool-header">
                  <div className="stack-modal-tool-icon">
                    <img
                      src={selectedStack.icon}
                      alt={selectedStack.name}
                      onError={(e) => {
                        if (selectedStack.fallbackIcon && e.target.src !== selectedStack.fallbackIcon) {
                          e.target.src = selectedStack.fallbackIcon;
                        }
                      }}
                    />
                  </div>
                  <div>
                    <div className="stack-modal-kicker">
                      <Layers size={12} />
                      <span>tool showcase</span>
                    </div>
                    <h2 className="stack-modal-title">{selectedStack.name}</h2>
                    <p className="stack-modal-subtitle">{selectedStack.role}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Body */}
            <div className="stack-modal-body">
              {selectedFolder ? (
                <>
                  {selectedFolder.description && (
                    <p className="stack-folder-desc-banner">{selectedFolder.description}</p>
                  )}
                  <div className="stack-frames-grid">
                    {selectedFolder.frames.map((frame, fIdx) => (
                      <div
                        key={fIdx}
                        className="stack-frame-card"
                        onClick={() =>
                          setLightboxState({
                            items: selectedFolder.frames,
                            index: fIdx
                          })
                        }
                      >
                        <div className="stack-frame-thumb">
                          <img src={frame.src} alt={frame.title} loading="lazy" />
                          <div className="stack-zoom-pill">
                            <ZoomIn size={14} />
                          </div>
                        </div>
                        <div className="stack-frame-meta">
                          <h3 className="stack-frame-title">{frame.title}</h3>
                          <p className="stack-frame-caption">{frame.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              ) : selectedStack.items.length === 0 ? (
                <div className="stack-empty-state">
                  <div className="stack-empty-icon">
                    <img
                      src={selectedStack.icon}
                      alt={selectedStack.name}
                      onError={(e) => {
                        if (selectedStack.fallbackIcon && e.target.src !== selectedStack.fallbackIcon) {
                          e.target.src = selectedStack.fallbackIcon;
                        }
                      }}
                    />
                  </div>
                  <h3 className="stack-empty-title">
                    {selectedStack.name} designs coming soon
                  </h3>
                  <p className="stack-empty-desc">
                    Curated works crafted with {selectedStack.name} are being added here shortly.
                  </p>
                </div>
              ) : (
                <div className="stack-showcase-sections">
                  {/* UI Frame Folders */}
                  {selectedStack.items.some((i) => i.type === 'folder') && (
                    <div className="stack-folders-grid">
                      {selectedStack.items
                        .filter((i) => i.type === 'folder')
                        .map((folder) => (
                          <div
                            key={folder.id}
                            className="stack-folder-card"
                            onClick={() => handleOpenFolder(folder)}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                handleOpenFolder(folder);
                              }
                            }}
                          >
                            {/* Folder Tab Top */}
                            <div className="stack-folder-tab-bar">
                              <div className="stack-folder-tab-pill">
                                <Folder size={14} style={{ color: selectedStack.accentColor }} />
                                <span>{folder.tag || 'UI Frames'}</span>
                              </div>
                              <span className="stack-folder-count">
                                {folder.frames.length} frames
                              </span>
                            </div>

                            {/* Stacked Preview Fan */}
                            <div className="stack-folder-preview-stage">
                              {(folder.coverFrames || folder.frames.slice(0, 3).map((f) => f.src)).map(
                                (thumbSrc, tIdx) => (
                                  <div
                                    key={tIdx}
                                    className={`stack-folder-mini-frame mini-frame-${tIdx}`}
                                  >
                                    <img
                                      src={thumbSrc}
                                      alt={`${folder.title} preview ${tIdx + 1}`}
                                      loading="lazy"
                                    />
                                  </div>
                                )
                              )}
                            </div>

                            {/* Folder Text & Open CTA */}
                            <div className="stack-folder-card-info">
                              <h3 className="stack-folder-card-title">{folder.title}</h3>
                              <p className="stack-folder-card-desc">{folder.description}</p>
                              <div className="stack-folder-open-row">
                                <span>open folder</span>
                                <ArrowRight size={14} />
                              </div>
                            </div>
                          </div>
                        ))}
                    </div>
                  )}

                  {/* Multi-Page PDF Documents (Scrollable) */}
                  {selectedStack.items.some((i) => i.type === 'pdf') && (
                    <div className="stack-subsection">
                      <div className="stack-subsection-header">
                        <div className="stack-subsection-title">
                          <FileText size={15} style={{ color: selectedStack.accentColor }} />
                          <span>Multi-Page PDF Designs</span>
                        </div>
                        <span className="stack-subsection-hint">
                          click to scroll through pages
                        </span>
                      </div>

                      <div className="stack-pdfs-grid">
                        {selectedStack.items
                          .filter((i) => i.type === 'pdf')
                          .map((pdfItem) => (
                            <div
                              key={pdfItem.id}
                              className="stack-pdf-card"
                              onClick={() => setPdfViewerItem(pdfItem)}
                              role="button"
                              tabIndex={0}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault();
                                  setPdfViewerItem(pdfItem);
                                }
                              }}
                            >
                              <div className="stack-pdf-top-bar">
                                <span className="stack-pdf-badge">
                                  <FileText size={12} />
                                  <span>{pdfItem.tag || 'PDF'}</span>
                                </span>
                                <span className="stack-pdf-scroll-tag">
                                  <ScrollText size={12} />
                                  <span>scrollable</span>
                                </span>
                              </div>

                              <div className="stack-pdf-thumb">
                                <img
                                  src={pdfItem.cover || pdfItem.pages[0]}
                                  alt={pdfItem.title}
                                  loading="lazy"
                                />
                                <div className="stack-pdf-page-stack-indicator">
                                  {pdfItem.pages.length} pages
                                </div>
                              </div>

                              <div className="stack-design-meta">
                                <h3 className="stack-frame-title">{pdfItem.title}</h3>
                                <p className="stack-frame-caption">{pdfItem.description}</p>
                                <div className="stack-folder-open-row" style={{ marginTop: '6px' }}>
                                  <span>scroll & view PDF</span>
                                  <ArrowRight size={14} />
                                </div>
                              </div>
                            </div>
                          ))}
                      </div>
                    </div>
                  )}

                  {/* Standalone Designs (e.g., Canva posters, HTML pages, Framer sites) */}
                  {selectedStack.items.some((i) => i.type === 'design') && (
                    <div className="stack-subsection">
                      {selectedStack.items.some((i) => i.type === 'pdf') && (
                        <div className="stack-subsection-header">
                          <div className="stack-subsection-title">
                            <Layers size={15} style={{ color: selectedStack.accentColor }} />
                            <span>Posters, Flyers & Brand Graphics</span>
                          </div>
                          <span className="stack-subsection-hint">
                            {selectedStack.items.filter((i) => i.type === 'design').length} designs
                          </span>
                        </div>
                      )}

                      <div className="stack-designs-grid">
                        {(() => {
                          const standaloneList = selectedStack.items.filter(
                            (i) => i.type === 'design'
                          );
                          return standaloneList.map((design, dIdx) => (
                            <div
                              key={design.id || dIdx}
                              className="stack-design-card"
                              onClick={() =>
                                setLightboxState({
                                  items: standaloneList,
                                  index: dIdx
                                })
                              }
                            >
                              <div className="stack-design-thumb">
                                <img src={design.src} alt={design.title} loading="lazy" />
                                <div className="stack-zoom-pill">
                                  <ZoomIn size={14} />
                                </div>
                              </div>
                              <div className="stack-design-meta">
                                <div className="stack-design-title-row">
                                  <h3 className="stack-frame-title">{design.title}</h3>
                                  {design.tag && (
                                    <span className="stack-design-tag">{design.tag}</span>
                                  )}
                                </div>
                                <p className="stack-frame-caption">{design.description}</p>
                                {design.liveUrl && (
                                  <a
                                    href={design.liveUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="stack-design-live-link"
                                    onClick={(e) => e.stopPropagation()}
                                  >
                                    <span>visit live</span>
                                    <ExternalLink size={12} />
                                  </a>
                                )}
                              </div>
                            </div>
                          ));
                        })()}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>,
          document.body
        )}

      {/* Scrollable Multi-Page PDF Document Viewer Modal */}
      {pdfViewerItem &&
        createPortal(
          <div
            className="cert-modal-backdrop"
            style={{ zIndex: 10050 }}
            onClick={() => setPdfViewerItem(null)}
          >
            <div
              className="stack-pdf-viewer-dialog"
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={pdfViewerItem.title}
            >
              {/* Sticky Reader Header */}
              <div className="stack-pdf-viewer-header">
                <div className="stack-pdf-viewer-title-group">
                  <div className="stack-pdf-viewer-icon">
                    <FileText size={20} color="#00c4cc" />
                  </div>
                  <div>
                    <h2 className="stack-pdf-viewer-title">{pdfViewerItem.title}</h2>
                    <p className="stack-pdf-viewer-sub">
                      {pdfViewerItem.pages.length} pages · scroll vertically to read
                    </p>
                  </div>
                </div>

                <div className="stack-pdf-viewer-actions">
                  <a
                    href={pdfViewerItem.pdfUrl}
                    download
                    className="cert-modal-action-link"
                    title="Download PDF"
                  >
                    <Download size={14} />
                    <span>Download PDF</span>
                  </a>
                  <a
                    href={pdfViewerItem.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cert-modal-action-link"
                    title="Open PDF in new tab"
                  >
                    <ExternalLink size={14} />
                    <span>Open Tab</span>
                  </a>
                  <button
                    className="stack-pdf-close-btn"
                    onClick={() => setPdfViewerItem(null)}
                    aria-label="Close PDF viewer"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              {/* Smooth Vertical Scroll Area with All PDF Pages */}
              <div className="stack-pdf-scroll-area">
                {pdfViewerItem.description && (
                  <p className="stack-pdf-viewer-desc">{pdfViewerItem.description}</p>
                )}

                <div className="stack-pdf-pages-stack">
                  {pdfViewerItem.pages.map((pageSrc, pIdx) => (
                    <div key={pIdx} className="stack-pdf-page-sheet">
                      <div className="stack-pdf-page-label">
                        Page {pIdx + 1} of {pdfViewerItem.pages.length}
                      </div>
                      <img
                        src={pageSrc}
                        alt={`${pdfViewerItem.title} — Page ${pIdx + 1}`}
                        loading="lazy"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* Fullscreen Stack Lightbox with Prev/Next Navigation */}
      {lightboxState &&
        lightboxState.items[lightboxState.index] &&
        createPortal(
          <div
            className="lightbox-backdrop"
            style={{ zIndex: 10050 }}
            onClick={() => setLightboxState(null)}
          >
          <div className="stack-lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="lightbox-close-btn"
              onClick={() => setLightboxState(null)}
              aria-label="Close fullscreen preview"
            >
              <X size={20} />
            </button>

            <div className="stack-lightbox-stage">
              {lightboxState.items.length > 1 && (
                <button
                  className="stack-lightbox-nav prev"
                  onClick={() =>
                    setLightboxState((prev) => ({
                      ...prev,
                      index: (prev.index - 1 + prev.items.length) % prev.items.length
                    }))
                  }
                  aria-label="Previous design"
                >
                  <ArrowLeft size={20} />
                </button>
              )}

              <img
                src={lightboxState.items[lightboxState.index].src}
                alt={lightboxState.items[lightboxState.index].title}
              />

              {lightboxState.items.length > 1 && (
                <button
                  className="stack-lightbox-nav next"
                  onClick={() =>
                    setLightboxState((prev) => ({
                      ...prev,
                      index: (prev.index + 1) % prev.items.length
                    }))
                  }
                  aria-label="Next design"
                >
                  <ArrowRight size={20} />
                </button>
              )}
            </div>

            <div className="stack-lightbox-footer">
              <div className="stack-lightbox-title-row">
                <span className="stack-lightbox-title">
                  {lightboxState.items[lightboxState.index].title}
                </span>
                {lightboxState.items.length > 1 && (
                  <span className="stack-lightbox-counter">
                    {lightboxState.index + 1} / {lightboxState.items.length}
                  </span>
                )}
              </div>
              {lightboxState.items[lightboxState.index].description && (
                <p className="lightbox-caption">
                  {lightboxState.items[lightboxState.index].description}
                </p>
              )}
            </div>
          </div>
        </div>,
          document.body
        )}
    </div>
  );
}
