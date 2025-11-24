import { Moon, Sun } from 'lucide-react';
import useThemeStore from '../../store/useThemeStore';

export const ThemeToggle = () => {
  const { isDarkMode, toggleTheme } = useThemeStore();
  
  return (
    <button
      onClick={toggleTheme}
      className="fixed top-20 right-6 z-40 p-3 bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-110"
      title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
    >
      {isDarkMode ? (
        <Sun className="w-6 h-6 text-yellow-500" />
      ) : (
        <Moon className="w-6 h-6 text-navy-900" />
      )}
    </button>
  );
};

export default ThemeToggle;

