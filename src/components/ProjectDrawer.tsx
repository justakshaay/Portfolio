import { useEffect, useRef, useState } from 'react';
import { portfolioProfile, type PortfolioCard } from '../data/portfolioData';

type ProjectDrawerProps = {
  card: PortfolioCard | null;
  isOpen: boolean;
  onClose: () => void;
};

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  const selector = [
    'a[href]',
    'button:not([disabled])',
    'input:not([disabled])',
    'textarea:not([disabled])',
    'select:not([disabled])',
    '[tabindex]:not([tabindex="-1"])',
  ].join(',');

  return Array.from(container.querySelectorAll<HTMLElement>(selector)).filter(
    (el) => !el.hasAttribute('disabled') && el.offsetParent !== null,
  );
}

export function ProjectDrawer({
  card,
  isOpen,
  onClose,
}: ProjectDrawerProps) {
  const drawerRef = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const [avatarFailed, setAvatarFailed] = useState(false);
  const [copiedEmailKey, setCopiedEmailKey] = useState<string | null>(null);
  const [resumeStatus, setResumeStatus] = useState<
    'checking' | 'available' | 'unavailable'
  >('checking');

  useEffect(() => {
    setAvatarFailed(false);
  }, [card?.avatarUrl]);

  useEffect(() => {
    setCopiedEmailKey(null);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = null;
    }
  }, [isOpen, card?.id]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async (emailAddress: string, key: string) => {
    let copied = false;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(emailAddress);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = emailAddress;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        textarea.style.pointerEvents = 'none';
        document.body.appendChild(textarea);
        textarea.select();
        copied = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        copied = false;
      }
    }

    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = null;
    }

    if (copied) {
      setCopiedEmailKey(key);
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedEmailKey(null);
        copyTimerRef.current = null;
      }, 2000);
    }
  };

  useEffect(() => {
    if (!isOpen || !card?.resumeUrl) {
      return;
    }

    let cancelled = false;
    setResumeStatus('checking');

    fetch(card.resumeUrl, { method: 'HEAD' })
      .then((res) => {
        if (cancelled) return;
        const contentType = res.headers.get('content-type') ?? '';
        const isValidPdf =
          res.ok &&
          !contentType.includes('text/html') &&
          (contentType.includes('pdf') || contentType === '');
        setResumeStatus(isValidPdf ? 'available' : 'unavailable');
      })
      .catch(() => {
        if (!cancelled) {
          setResumeStatus('unavailable');
        }
      });

    return () => {
      cancelled = true;
    };
  }, [isOpen, card?.resumeUrl]);

  // Move focus to close button when drawer opens and reset scroll position
  useEffect(() => {
    if (!isOpen) return;

    if (contentRef.current) {
      contentRef.current.scrollTop = 0;
    }

    const frameId = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [isOpen, card?.id]);

  // Trap Tab focus within drawer while open
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Tab' || !drawerRef.current) return;

      const focusable = getFocusableElements(drawerRef.current);
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  return (
    <>
      <div
        className={`drawer-backdrop ${isOpen ? 'drawer-backdrop--open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        ref={drawerRef}
        className={`project-drawer ${isOpen ? 'project-drawer--open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-hidden={!isOpen}
        aria-labelledby={card ? 'drawer-title' : undefined}
        inert={!isOpen ? true : undefined}
      >
        {card && (
          <>
            <div className="project-drawer__topbar">
              <div className="project-drawer__meta">
                <span className="project-drawer__category">{card.category}</span>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                className="project-drawer__close"
                onClick={onClose}
                aria-label="Close details drawer"
              >
                <span aria-hidden="true">✕</span>
                <span>CLOSE</span>
              </button>
            </div>

            <div ref={contentRef} className="project-drawer__content">
              <header>
                <h2 id="drawer-title" className="project-drawer__title">
                  {card.title}
                </h2>
                {card.subtitle && (
                  <p className="project-drawer__subtitle">{card.subtitle}</p>
                )}
              </header>

              {card.id === 'about' && (
                <section aria-label="Portrait">
                  <div className="project-drawer__portrait-frame">
                    {card.avatarUrl && !avatarFailed ? (
                      <img
                        src={card.avatarUrl}
                        alt={card.avatarAlt ?? portfolioProfile.name}
                        className="project-drawer__portrait-img"
                        onError={() => setAvatarFailed(true)}
                      />
                    ) : (
                      <div
                        className="project-drawer__portrait-fallback"
                        aria-hidden="true"
                      >
                        <span className="project-drawer__portrait-accent" />
                        <span className="project-drawer__portrait-code">
                          AK // 01
                        </span>
                      </div>
                    )}
                  </div>
                </section>
              )}

              {card.id === 'about' && (
                <section aria-label="Verified profile summary">
                  <h3 className="project-drawer__section-label">PROFILE DETAILS</h3>
                  <div className="project-drawer__profile-grid">
                    <div className="project-drawer__profile-item">
                      <span className="project-drawer__profile-key">NAME</span>
                      <span className="project-drawer__profile-val">
                        {portfolioProfile.name}
                      </span>
                    </div>
                    <div className="project-drawer__profile-item">
                      <span className="project-drawer__profile-key">ROLE</span>
                      <span className="project-drawer__profile-val">
                        {portfolioProfile.role}
                      </span>
                    </div>
                    <div className="project-drawer__profile-item">
                      <span className="project-drawer__profile-key">DEGREE</span>
                      <span className="project-drawer__profile-val">
                        {portfolioProfile.degree}
                      </span>
                    </div>
                    <div className="project-drawer__profile-item">
                      <span className="project-drawer__profile-key">INSTITUTION</span>
                      <span className="project-drawer__profile-val">
                        {portfolioProfile.college}
                      </span>
                    </div>
                    <div className="project-drawer__profile-item">
                      <span className="project-drawer__profile-key">LOCATION</span>
                      <span className="project-drawer__profile-val">
                        {portfolioProfile.location}
                      </span>
                    </div>
                    <div className="project-drawer__profile-item project-drawer__profile-item--full">
                      <span className="project-drawer__profile-key">EMAIL</span>
                      <span className="project-drawer__profile-val">
                        {portfolioProfile.email}
                      </span>
                    </div>
                  </div>
                </section>
              )}

              {card.id === 'skills' && card.skillGroups && (
                <section aria-label="Categorized skill groups">
                  <h3 className="project-drawer__section-label">
                    CAPABILITIES & STACK
                  </h3>
                  <div className="project-drawer__skills-grid">
                    {card.skillGroups.map((group) => (
                      <div key={group.id} className="project-drawer__skill-block">
                        <div className="project-drawer__skill-head">
                          <span className="project-drawer__skill-label">
                            {group.label}
                          </span>
                        </div>
                        <div className="project-drawer__skill-badges">
                          {group.items.map((item) => (
                            <span key={item} className="project-drawer__skill-badge">
                              {item}
                            </span>
                          ))}
                        </div>
                        <p className="project-drawer__skill-note">{group.note}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {card.id === 'focus' && card.focusDomains && (
                <section aria-label="Core engineering domains">
                  <h3 className="project-drawer__section-label">
                    FOCUS SPECIFICATIONS
                  </h3>
                  <div className="project-drawer__focus-list">
                    {card.focusDomains.map((domain) => (
                      <div key={domain.id} className="project-drawer__focus-block">
                        <span className="project-drawer__focus-code">
                          {domain.code}
                        </span>
                        <p className="project-drawer__focus-desc">
                          {domain.description}
                        </p>
                        {domain.connectedProjects.length > 0 && (
                          <div className="project-drawer__focus-projects">
                            <span className="project-drawer__focus-rel">
                              APPLIED IN:
                            </span>
                            {domain.connectedProjects.map((proj) => (
                              <span
                                key={proj}
                                className="project-drawer__skill-badge"
                              >
                                {proj}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {card.description && (
                <section>
                  <h3 className="project-drawer__section-label">OVERVIEW</h3>
                  <p className="project-drawer__copy">{card.description}</p>
                </section>
              )}

              {card.id === 'about' && portfolioProfile.bio && (
                <section>
                  <h3 className="project-drawer__section-label">BIOGRAPHY</h3>
                  <p className="project-drawer__copy">{portfolioProfile.bio}</p>
                </section>
              )}

              {card.context && (
                <section>
                  <h3 className="project-drawer__section-label">BACKGROUND</h3>
                  <p className="project-drawer__copy">{card.context}</p>
                </section>
              )}

              {card.highlights.length > 0 && (
                <section>
                  <h3 className="project-drawer__section-label">HIGHLIGHTS</h3>
                  <ul className="project-drawer__highlights">
                    {card.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </section>
              )}

              {card.technologies.length > 0 && (
                <section>
                  <h3 className="project-drawer__section-label">TECHNOLOGIES</h3>
                  <div className="project-drawer__tech-list">
                    {card.technologies.map((tech) => (
                      <span key={tech} className="project-drawer__tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </section>
              )}

              {(card.links.length > 0 || card.resumeUrl) && (
                <section>
                  <h3 className="project-drawer__section-label">LINKS</h3>
                  <div className="project-drawer__links">
                    {card.resumeUrl &&
                      (resumeStatus === 'available' ? (
                        <a
                          href={card.resumeUrl}
                          download
                          className="project-drawer__link project-drawer__link--cv"
                          aria-label="Download Akshay Kumar CV (PDF)"
                        >
                          <span>DOWNLOAD CV</span>
                          <span aria-hidden="true">↘</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          className="project-drawer__link project-drawer__link--cv-disabled"
                          disabled
                          aria-disabled="true"
                        >
                          <span>
                            {resumeStatus === 'checking'
                              ? 'CHECKING CV...'
                              : 'DOWNLOAD CV (PDF PENDING)'}
                          </span>
                          <span aria-hidden="true">↘</span>
                        </button>
                      ))}

                    {card.links.map((link) => {
                      const isEmail = link.type === 'email';

                      if (isEmail) {
                        const emailAddress = link.url || portfolioProfile.email;
                        const linkKey = link.url + link.label;
                        const isCopied = copiedEmailKey === linkKey;

                        return (
                          <button
                            key={linkKey}
                            type="button"
                            className={`project-drawer__link project-drawer__link--primary ${
                              isCopied ? 'project-drawer__link--copied' : ''
                            }`}
                            onClick={() => void handleCopyEmail(emailAddress, linkKey)}
                            aria-label={`Copy email address ${emailAddress}`}
                          >
                            <span>{isCopied ? emailAddress : link.label}</span>
                            <span
                              className={
                                isCopied
                                  ? 'project-drawer__copied-feedback'
                                  : undefined
                              }
                              aria-live="polite"
                            >
                              {isCopied ? 'COPIED ✓' : 'COPY'}
                            </span>
                          </button>
                        );
                      }

                      const isExternalHttp = /^https?:\/\//i.test(link.url);
                      const isPrimary = link.type === 'live';

                      return (
                        <a
                          key={link.url + link.label}
                          href={link.url}
                          className={`project-drawer__link ${
                            isPrimary ? 'project-drawer__link--primary' : ''
                          }`}
                          target={isExternalHttp ? '_blank' : undefined}
                          rel={isExternalHttp ? 'noopener noreferrer' : undefined}
                          aria-label={
                            isExternalHttp
                              ? `${link.label} (opens in a new tab)`
                              : link.label
                          }
                        >
                          <span>{link.label}</span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      );
                    })}
                  </div>
                </section>
              )}
            </div>
          </>
        )}
      </aside>
    </>
  );
}
