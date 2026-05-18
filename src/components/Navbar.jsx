import { useState } from 'react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ openModal }) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#home" className="inline-flex shrink-0 items-center gap-3 text-lg font-semibold text-darknavy transition-all duration-200 ease-out hover:scale-[1.02] md:text-xl">
          <span className="inline-flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
              <path d="M12 2.5c-3.5 4.2-6 7.8-6 11.4 0 3.3 2.7 6 6 6s6-2.7 6-6c0-3.6-2.5-7.2-6-11.4Zm0 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7Z" />
            </svg>
          </span>
          AquaPay
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-slate-700 transition-all duration-200 ease-out hover:text-primary hover:scale-[1.02]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={() => openModal('login')}
            className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-darknavy transition-all duration-200 ease-out hover:border-slate-400 hover:bg-slate-50 hover:scale-[1.02]"
          >
            Log In
          </button>
          <button
            type="button"
            onClick={() => openModal('signup')}
            className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white transition-all duration-200 ease-out hover:bg-blue-600 hover:scale-[1.02]"
          >
            Sign Up
          </button>
        </div>

        <button
          type="button"
          onClick={() => setDrawerOpen((open) => !open)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-darknavy transition-all duration-200 ease-out hover:bg-slate-100 hover:scale-[1.02] md:hidden"
          aria-label="Toggle menu"
        >
          {drawerOpen ? (
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      {drawerOpen && (
        <div className="border-t border-slate-200/70 bg-white px-4 pb-5 pt-4 shadow-sm md:hidden">
          <div className="space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setDrawerOpen(false)}
                className="block rounded-2xl px-4 py-3 text-base font-medium text-darknavy transition-all duration-200 ease-out hover:bg-slate-100 hover:scale-[1.02]"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="mt-4 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                openModal('login');
              }}
              className="w-full rounded-full border border-slate-300 px-4 py-3 text-sm font-semibold text-darknavy transition-all duration-200 ease-out hover:bg-slate-50 hover:scale-[1.02]"
            >
              Log In
            </button>
            <button
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                openModal('signup');
              }}
              className="w-full rounded-full bg-primary px-4 py-3 text-sm font-semibold text-white transition-all duration-200 ease-out hover:bg-blue-600 hover:scale-[1.02]"
            >
              Sign Up
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
