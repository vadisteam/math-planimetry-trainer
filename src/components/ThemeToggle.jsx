import { useThemeContext } from "../context/ThemeContext.jsx";

function ThemeToggle() {
  const { theme, toggleTheme } = useThemeContext();
  return (
    <button className="theme-toggle" type="button" onClick={toggleTheme}
      aria-label={theme === "light" ? "Включить тёмную тему" : "Включить светлую тему"}
      aria-pressed={theme === "dark"}>
      <span className="theme-toggle__icon" aria-hidden="true">{theme === "light" ? "🌙" : "☀️"}</span>
      <span>{theme === "light" ? "Тёмная тема" : "Светлая тема"}</span>
    </button>
  );
}
export default ThemeToggle;
