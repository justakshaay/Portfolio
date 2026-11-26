import { portfolioProfile } from '../data/portfolioData';

export function Header() {
  return (
    <header className="editorial-header">
      <p className="editorial-header__col editorial-header__col--left">
        WELCOME TO MY
      </p>
      <p className="editorial-header__col editorial-header__col--center">
        PORTFOLIO / 2026
      </p>
      <p className="editorial-header__col editorial-header__col--right">
        {portfolioProfile.headline.toUpperCase()}
      </p>
    </header>
  );
}
