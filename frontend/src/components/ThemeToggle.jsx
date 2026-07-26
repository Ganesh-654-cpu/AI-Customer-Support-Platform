import { useTheme } from './ThemeContext';

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      onClick={toggleTheme}
      className="relative w-14 h-7 rounded-full transition-colors duration-300 flex items-center px-1"
      style={{ background: isDark ? '#1e293b' : '#22D3EE' }}
      title="Toggle theme"
    >
      <span
        className="absolute h-5 w-5 rounded-full bg-white shadow-md flex items-center justify-center text-xs transition-transform duration-300"
        style={{ transform: isDark ? 'translateX(0px)' : 'translateX(28px)' }}
      >
        {isDark ? '🌙' : '☀️'}
      </span>
    </button>
  );
}

export default ThemeToggle;