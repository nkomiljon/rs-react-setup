import { NavLink } from 'react-router';

export const Header = () => {
  return (
    <header className="header">
      <div className="container header__inner">
        <NavLink to="/" className="logo">
          <span className="logo__icon">◎</span>
          <span className="logo__title">Multiverse Explorer</span>
        </NavLink>
        <nav className="nav" aria-label="Main">
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? 'nav__link nav__link--active' : 'nav__link')}
            aria-current="page"
          >
            Characters
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) => (isActive ? 'nav__link nav__link--active' : 'nav__link')}
          >
            About
          </NavLink>
        </nav>
      </div>
    </header>
  );
};
