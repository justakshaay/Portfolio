import { portfolioProfile } from '../data/portfolioData';

export function Header() {
  return (
    <header className="editorial-header">
      <p className="editorial-header__col editorial-header__col--right">
        {portfolioProfile.headline.toUpperCase()}
      </p>
    </header>
  );
}
