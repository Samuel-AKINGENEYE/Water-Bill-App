const services = [
  {
    title: 'Instant Bill Fetch',
    description: 'Retrieve your bill by entering your customer ID. No waiting.',
    bg: 'bg-blue-100 text-blue-700',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15V6a2 2 0 0 0-2-2H7l-2 2H5a2 2 0 0 0-2 2v9" />
        <path d="M7 10h8M7 14h5M7 18h8" />
        <path d="M15 3v4" />
      </svg>
    ),
  },
  {
    title: 'Secure Online Payment',
    description: 'Pay by card, UPI, or wallet with encrypted transactions.',
    bg: 'bg-emerald-100 text-emerald-700',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    ),
  },
  {
    title: 'Payment History',
    description: 'Access all past payments and download receipts anytime.',
    bg: 'bg-violet-100 text-violet-700',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3v5h5" />
        <path d="M3 14v7h7" />
        <path d="M21 21V10h-7" />
        <path d="M10 14 21 3" />
      </svg>
    ),
  },
  {
    title: 'Due Date Reminders',
    description: 'Get notified before your bill is due.',
    bg: 'bg-amber-100 text-amber-700',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
        <path d="M13.73 21a2 2 0 0 1-3.46 0" />
      </svg>
    ),
  },
  {
    title: 'Mobile Friendly',
    description: 'Works perfectly on phone, tablet, and desktop.',
    bg: 'bg-pink-100 text-pink-700',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="7" y="2" width="10" height="20" rx="2" />
        <path d="M11 18h2" />
      </svg>
    ),
  },
  {
    title: '24/7 Access',
    description: 'Check and pay anytime. No office hours.',
    bg: 'bg-teal-100 text-teal-700',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="8" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
  },
];

export default function ServicesSection() {
  return (
    <section className="bg-softwhite py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-primary">Services</p>
          <h2 className="mt-4 text-3xl font-semibold leading-tight text-darknavy sm:text-4xl">
            Everything You Need for Water Bills
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            Fast bill lookup and secure online payments in one place.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="rounded-[2rem] border border-slate-200 bg-white p-6 transition-all duration-200 ease-out hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200"
            >
              <div className={`inline-flex h-10 w-10 items-center justify-center rounded-full ${service.bg}`}>
                {service.icon}
              </div>
              <h3 className="mt-6 text-xl font-semibold text-darknavy">{service.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
