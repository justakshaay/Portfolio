import { portfolioProfile } from '../data/portfolioData';

const RING_PHRASE = `${portfolioProfile.tagline} • ${portfolioProfile.name.toUpperCase()} • ${portfolioProfile.tagline} • ${portfolioProfile.name.toUpperCase()} • `;

export function OrbitRing() {
  return (
    <div className="orbit-ring" aria-hidden="true">
      <svg className="orbit-ring__svg" viewBox="0 0 320 320">
        <defs>
          <path
            id="portfolio-orbit-circle"
            d="M 160, 160 m -122, 0 a 122,122 0 1,1 244,0 a 122,122 0 1,1 -244,0"
          />
        </defs>
        <text className="orbit-ring__text">
          <textPath href="#portfolio-orbit-circle" startOffset="0%">
            {RING_PHRASE}
          </textPath>
        </text>
      </svg>
    </div>
  );
}
