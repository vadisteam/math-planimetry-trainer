import { NavLink } from "react-router-dom";
import ThemeToggle from "./ThemeToggle.jsx";

function Header({ showHero = true }) {
  return (
    <header className="site-header" id="top">
      <div className="site-header__inner">
        <NavLink className="brand" to="/" aria-label="Математический тренажёр">
          <span className="brand__mark" aria-hidden="true">∑</span>
          <span>Математический тренажёр</span>
        </NavLink>

        <nav className="main-nav" aria-label="Основная навигация">
          <NavLink to="/" end>Задачи</NavLink>
          <NavLink to="/control">Контрольная</NavLink>
          <NavLink to="/stats">Результаты</NavLink>
          <NavLink to="/about">О проекте</NavLink>
        </nav>

        <ThemeToggle />
      </div>

      {showHero && (
        <div className="hero">
          <div className="hero__content">
            <p className="eyebrow eyebrow--light">
              Учись в своём темпе
            </p>

            <h1>Геометрия становится понятнее</h1>

            <p>
              12 задач по основным темам планиметрии — от прямоугольников
              до сравнения площадей.
            </p>
          </div>

          <div className="hero__shape" aria-hidden="true">
            <span className="shape shape--circle" />
            <span className="shape shape--triangle" />
            <span className="shape shape--square" />
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;