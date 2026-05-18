export default function Footer() {
  return (
    <footer className="bg-darknavy text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="inline-flex items-center gap-3 text-2xl font-semibold text-white">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                  <path d="M12 2.5c-3.5 4.2-6 7.8-6 11.4 0 3.3 2.7 6 6 6s6-2.7 6-6c0-3.6-2.5-7.2-6-11.4Zm0 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7Z" />
                </svg>
              </span>
              AquaPay
            </div>
            <p className="mt-4 max-w-sm text-sm leading-6 text-slate-300">
              Pay smarter, not harder.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-300">
              Quick Links
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-slate-200">
              <li>
                <a href="#home" className="transition hover:text-white">Home</a>
              </li>
              <li>
                <a href="#services" className="transition hover:text-white">Services</a>
              </li>
              <li>
                <a href="#pay" className="transition hover:text-white">Pay Bill</a>
              </li>
              <li>
                <a href="#history" className="transition hover:text-white">History</a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-300">
              Legal
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-slate-200">
              <li>
                <a href="#privacy" className="transition hover:text-white">Privacy Policy</a>
              </li>
              <li>
                <a href="#terms" className="transition hover:text-white">Terms of Service</a>
              </li>
              <li>
                <a href="#support" className="transition hover:text-white">Support</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-700/80 bg-[#081325] px-4 py-5 sm:px-6 lg:px-8">
        <div className="mx-auto flex flex-col gap-4 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
          <p>© 2026 AquaPay. All rights reserved.</p>
          <div className="inline-flex items-center gap-2 text-slate-400">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="11" width="18" height="11" rx="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            </span>
            End-to-end encrypted
          </div>
        </div>
      </div>
    </footer>
  );
}
