import { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '@/components/ThemeProvider';

const ThemeToggle = () => {
  const { isDark, toggleTheme } = useTheme();
  const [visible, setVisible] = useState(false);
  const [pulsing, setPulsing] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setVisible(true), 1200);
    const t2 = setTimeout(() => setPulsing(true), 1800);
    const t3 = setTimeout(() => setPulsing(false), 5000);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  return (
    <div
      className={`fixed right-5 top-1/2 -translate-y-1/2 z-50 flex flex-col items-center gap-2 transition-all duration-700 ease-out ${
        visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-16'
      }`}
    >
      <span className="text-[10px] font-semibold tracking-widest text-muted-foreground uppercase [writing-mode:vertical-rl] rotate-180">
        {isDark ? 'Dark' : 'Light'}
      </span>

      <button
        onClick={toggleTheme}
        aria-label="Toggle theme"
        title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        className={`relative w-12 h-12 rounded-full flex items-center justify-center border-2 border-primary/50 bg-background shadow-glow-subtle cursor-pointer group transition-all duration-300 hover:scale-110 hover:border-primary hover:shadow-glow-blue ${
          pulsing ? 'animate-glow-pulse' : ''
        }`}
      >
        <span className="absolute inset-0 rounded-full border border-primary/20 group-hover:border-primary/50 transition-all duration-300 group-hover:scale-110" />

        <Sun className={`absolute h-5 w-5 text-amber-400 transition-all duration-500 ${isDark ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 rotate-90 scale-50'}`} />
        <Moon className={`absolute h-5 w-5 text-blue-400 transition-all duration-500 ${isDark ? 'opacity-0 -rotate-90 scale-50' : 'opacity-100 rotate-0 scale-100'}`} />

        {/* Tooltip */}
        <span className="absolute right-14 whitespace-nowrap bg-card border border-border/60 text-foreground text-xs font-medium px-3 py-1.5 rounded-lg shadow-professional opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none translate-x-2 group-hover:translate-x-0">
          {isDark ? 'Light mode' : 'Dark mode'}
          <span className="absolute right-[-4px] top-1/2 -translate-y-1/2 w-2 h-2 bg-card border-r border-t border-border/60 rotate-45" />
        </span>
      </button>

      <span className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${isDark ? 'bg-blue-400' : 'bg-amber-400'}`} />
    </div>
  );
};

export default ThemeToggle;