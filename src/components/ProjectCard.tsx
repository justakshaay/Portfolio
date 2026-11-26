import { useEffect, useState, type CSSProperties } from 'react';
import { portfolioProfile, type PortfolioCard } from '../data/portfolioData';

type ProjectCardProps = {
  card: PortfolioCard;
  index: number;
  total: number;
  activeIndex: number;
  isStacked: boolean;
  entranceDone: boolean;
  onSelect: (index: number) => void;
  onOpen: (index: number, triggerEl: HTMLButtonElement | null) => void;
  setCardRef: (index: number) => (node: HTMLButtonElement | null) => void;
};

function FocusTargetGraphic() {
  return (
    <svg
      className="specimen-svg"
      viewBox="0 0 180 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <line x1="18" y1="36" x2="162" y2="36" stroke="rgba(10,10,10,0.22)" strokeWidth="1" />
      <line x1="90" y1="6" x2="90" y2="66" stroke="rgba(10,10,10,0.22)" strokeWidth="1" />
      <circle cx="90" cy="36" r="26" stroke="#0A0A0A" strokeWidth="1.2" />
      <circle cx="90" cy="36" r="15" stroke="#0A0A0A" strokeWidth="1" strokeDasharray="3 3" />
      <line x1="56" y1="58" x2="124" y2="14" stroke="#EB4A36" strokeWidth="1.6" />
      <circle cx="90" cy="36" r="5" fill="#EB4A36" />
      <rect x="34" y="16" width="8" height="8" stroke="#0A0A0A" strokeWidth="1.2" fill="#FAFAFA" />
      <rect x="138" y="48" width="8" height="8" fill="#0A0A0A" />
    </svg>
  );
}

function ProjectSpecimenGraphic({ cardId }: { cardId: string }) {
  if (cardId === 'navis') {
    return (
      <svg
        className="specimen-svg"
        viewBox="0 0 180 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Coordinate crosshair & telemetry arc */}
        <line x1="16" y1="36" x2="164" y2="36" stroke="rgba(10,10,10,0.22)" strokeWidth="1" />
        <line x1="90" y1="6" x2="90" y2="66" stroke="rgba(10,10,10,0.22)" strokeWidth="1" />
        <circle cx="90" cy="36" r="24" stroke="#0A0A0A" strokeWidth="1.2" />
        <circle cx="90" cy="36" r="11" stroke="#0A0A0A" strokeWidth="1" strokeDasharray="3 3" />
        {/* Orbital trajectory + rover waypoint */}
        <path d="M 32 54 Q 90 12 148 22" stroke="#EB4A36" strokeWidth="1.5" />
        <polygon points="90,28 97,41 83,41" fill="#0A0A0A" />
        <circle cx="148" cy="22" r="4" fill="#EB4A36" />
        <rect x="26" y="50" width="8" height="8" stroke="#0A0A0A" strokeWidth="1.2" fill="#FAFAFA" />
      </svg>
    );
  }

  if (cardId === 'passforge') {
    return (
      <svg
        className="specimen-svg"
        viewBox="0 0 180 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Geometric key + security matrix */}
        <rect x="24" y="16" width="44" height="40" stroke="#0A0A0A" strokeWidth="1.2" />
        <circle cx="38" cy="28" r="3" fill="#0A0A0A" />
        <circle cx="54" cy="28" r="3" fill="#EB4A36" />
        <circle cx="38" cy="44" r="3" fill="#0A0A0A" />
        <circle cx="54" cy="44" r="3" fill="#0A0A0A" />
        {/* Key shaft & teeth */}
        <circle cx="92" cy="36" r="12" stroke="#0A0A0A" strokeWidth="2.2" />
        <circle cx="92" cy="36" r="4" fill="#EB4A36" />
        <rect x="104" y="34" width="52" height="4" fill="#0A0A0A" />
        <rect x="128" y="38" width="6" height="10" fill="#0A0A0A" />
        <rect x="142" y="38" width="6" height="14" fill="#EB4A36" />
        <rect x="150" y="38" width="6" height="8" fill="#0A0A0A" />
      </svg>
    );
  }

  return (
    <svg
      className="specimen-svg"
      viewBox="0 0 180 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Viewfinder brackets + waveform + transport triangle */}
      <path d="M 22 22 L 22 12 L 34 12" stroke="#0A0A0A" strokeWidth="1.5" />
      <path d="M 158 22 L 158 12 L 146 12" stroke="#0A0A0A" strokeWidth="1.5" />
      <path d="M 22 50 L 22 60 L 34 60" stroke="#0A0A0A" strokeWidth="1.5" />
      <path d="M 158 50 L 158 60 L 146 60" stroke="#0A0A0A" strokeWidth="1.5" />
      <polygon points="44,24 64,36 44,48" fill="#EB4A36" />
      {/* Audio/video waveform bars */}
      <rect x="78" y="28" width="5" height="16" fill="#0A0A0A" />
      <rect x="89" y="18" width="5" height="36" fill="#0A0A0A" />
      <rect x="100" y="24" width="5" height="24" fill="#EB4A36" />
      <rect x="111" y="14" width="5" height="44" fill="#0A0A0A" />
      <rect x="122" y="26" width="5" height="20" fill="#0A0A0A" />
      <rect x="133" y="20" width="5" height="32" fill="#EB4A36" />
    </svg>
  );
}

export function ProjectCard({
  card,
  index,
  total,
  activeIndex,
  isStacked,
  entranceDone,
  onSelect,
  onOpen,
  setCardRef,
}: ProjectCardProps) {
  const [avatarFailed, setAvatarFailed] = useState(false);

  useEffect(() => {
    setAvatarFailed(false);
  }, [card.avatarUrl]);

  let offset = index - activeIndex;
  const half = Math.floor(total / 2);
  if (offset > half) offset -= total;
  if (offset < -half) offset += total;

  const absOffset = Math.abs(offset);
  const cardDir = Math.sign(offset);
  const isActive = offset === 0;
  const isOuter = absOffset === 3;

  const zIndex = isActive
    ? 40
    : absOffset === 1
      ? 30
      : absOffset === 2
        ? 20
        : 10;

  const cardStyle = {
    '--card-offset': offset,
    '--abs-offset': absOffset,
    '--card-dir': cardDir,
    '--card-z': zIndex,
    ...(entranceDone
      ? {}
      : {
          transitionDuration: '0.5s',
          transitionDelay: `${index * 50}ms`,
        }),
  } as CSSProperties;

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (isActive) {
      onOpen(index, event.currentTarget);
    } else {
      onSelect(index);
    }
  };

  const renderCardBody = () => {
    if (card.id === 'about') {
      const showAvatar = Boolean(card.avatarUrl) && !avatarFailed;

      return (
        <div className="project-card__body project-card__body--about">
          <div className="about-card__identity">
            <span className="about-card__role-pill">{portfolioProfile.role}</span>
            <h2 className="about-card__name">{portfolioProfile.name}</h2>
          </div>

          <div className="about-card__portrait-frame">
            {showAvatar ? (
              <img
                src={card.avatarUrl}
                alt={card.avatarAlt ?? portfolioProfile.name}
                className="about-card__portrait-img"
                onError={() => setAvatarFailed(true)}
              />
            ) : (
              <div className="about-card__portrait-fallback" aria-hidden="true">
                <span className="about-card__portrait-accent" />
                <span className="about-card__portrait-code">AK</span>
              </div>
            )}
          </div>

          <dl className="about-card__grid">
            <div className="about-card__cell">
              <dt>DEGREE</dt>
              <dd>{portfolioProfile.degree}</dd>
            </div>
            <div className="about-card__cell">
              <dt>INSTITUTION</dt>
              <dd>{portfolioProfile.college}</dd>
            </div>
            <div className="about-card__cell about-card__cell--location">
              <dt>BASE</dt>
              <dd>{portfolioProfile.location}</dd>
            </div>
          </dl>
        </div>
      );
    }

    if (card.id === 'skills' && card.skillGroups) {
      return (
        <div className="project-card__body project-card__body--skills">
          <h2 className="project-card__top-heading">{card.title}</h2>
          <div className="skills-matrix-list">
            {card.skillGroups.map((group) => (
              <div key={group.id} className="skills-matrix-row">
                <span className="skills-matrix-row__label">{group.cardLabel}</span>
                <div className="skills-matrix-row__badges">
                  {group.cardItems.map((item) => (
                    <span key={item} className="skills-matrix-badge">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (card.id === 'focus' && card.focusDomains) {
      return (
        <div className="project-card__body project-card__body--focus">
          <h2 className="project-card__top-heading">{card.title}</h2>
          <div className="focus-graphic-frame">
            <FocusTargetGraphic />
          </div>
          <ul className="focus-domain-list">
            {card.focusDomains.map((domain) => (
              <li key={domain.id} className="focus-domain-pill">
                <span className="focus-domain-pill__dot" aria-hidden="true" />
                <span>{domain.cardTag}</span>
              </li>
            ))}
          </ul>
        </div>
      );
    }

    if (card.id === 'contact') {
      return (
        <div className="project-card__body project-card__body--contact">
          <h2 className="project-card__top-heading">{card.label}</h2>
          <div className="contact-hero-box">
            <span className="contact-hero-box__bar" aria-hidden="true" />
            <h3 className="contact-hero-box__title">GET IN TOUCH ↗</h3>
          </div>

          <dl className="about-card__grid">
            <div className="about-card__cell">
              <dt>EMAIL</dt>
              <dd>{portfolioProfile.email}</dd>
            </div>
            <div className="about-card__cell">
              <dt>GITHUB</dt>
              <dd>@{portfolioProfile.username}</dd>
            </div>
            <div className="about-card__cell">
              <dt>LINKEDIN</dt>
              <dd>akshay-kumar-2472b6381</dd>
            </div>
          </dl>
        </div>
      );
    }

    return (
      <div className="project-card__body project-card__body--specimen">
        <div className="specimen-card__main">
          <h2 className="project-card__top-heading">{card.title}</h2>
          <p className="project-card__subtitle">{card.subtitle}</p>
        </div>
        <div className="specimen-graphic-frame">
          <ProjectSpecimenGraphic cardId={card.id} />
        </div>
        {card.technologies.length > 0 && (
          <div className="project-card__tags">
            {card.technologies.slice(0, 3).map((tech) => (
              <span key={tech} className="project-card__tag">
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <button
      ref={setCardRef(index)}
      type="button"
      className={`project-card project-card--${card.id} ${
        isActive ? 'project-card--active' : ''
      } ${isOuter ? 'project-card--outer' : ''} ${
        isStacked ? 'project-card--stacked' : ''
      }`}
      style={cardStyle}
      onClick={handleClick}
      aria-pressed={isActive}
      aria-label={
        isActive
          ? `${card.label}: ${card.title}. Open details`
          : `${card.label}: ${card.title}. Center card`
      }
    >
      {renderCardBody()}

      <div className="project-card__footer">
        <span className="project-card__label">{card.label}</span>
        <span className="project-card__action" aria-hidden="true">
          OPEN →
        </span>
      </div>
    </button>
  );
}
