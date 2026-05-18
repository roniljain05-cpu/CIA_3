import { ArrowUpRight, Moon, Sun } from 'lucide-react';

export function Navbar({ onStart, theme, onToggleTheme }) {
  return (
    <header className="fixed left-0 right-0 top-4 z-50 px-4">
      <nav className="mx-auto flex max-w-7xl items-center justify-between">
        <button onClick={onStart} className="glass grid h-12 w-12 place-items-center rounded-full text-left">
          <span className="font-heading text-2xl italic text-white">r</span>
        </button>
        <div className="glass hidden items-center gap-1 rounded-full px-1.5 py-1.5 text-sm font-medium text-white/80 md:flex">
          <a href="#" className="rounded-full px-3 py-2 hover:text-white">Home</a>
          <a href="#features" className="rounded-full px-3 py-2 hover:text-white">Features</a>
          <a href="#builder" className="rounded-full px-3 py-2 hover:text-white">Builder</a>
          <a href="#templates" className="rounded-full px-3 py-2 hover:text-white">Templates</a>
          <button onClick={onStart} className="ml-1 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-semibold text-black">
            Build My Resume <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onToggleTheme}
            className="glass grid h-12 w-12 place-items-center rounded-full text-white"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5 text-slate-900" />}
          </button>
        </div>
      </nav>
    </header>
  );
}
