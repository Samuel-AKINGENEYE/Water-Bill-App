import { useEffect, useState } from 'react';

const slides = [
  {
    title: 'Pay Your Water Bill in Seconds',
    description: 'Skip the queues. Anytime, anywhere.',
    action: 'Pay Now',
  },
  {
    title: 'Fetch Your Bill Instantly',
    description: 'Enter your account number for real-time bill details.',
    action: 'Check Bill',
  },
  {
    title: 'Track Your Payments',
    description: 'View history, download receipts, stay on top of due dates.',
    action: 'View History',
  },
  {
    title: 'Simple, Secure, Fast',
    description: 'Built with modern tech for a smooth experience.',
    action: 'Get Started',
  },
];

export default function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const goToSlide = (index) => setActiveIndex(index);
  const goPrev = () => setActiveIndex((current) => (current - 1 + slides.length) % slides.length);
  const goNext = () => setActiveIndex((current) => (current + 1) % slides.length);

  return (
    <section className="relative overflow-hidden">
      <div className="relative">
        {slides.map((slide, index) => (
          <div
            key={slide.title}
            className={`absolute inset-0 flex items-center justify-center px-4 py-16 sm:px-6 sm:py-24 transition-opacity duration-700 ease-in-out ${
              index === activeIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <div className="flex min-h-[520px] w-full items-center justify-center bg-gradient-to-br from-primary/20 via-softwhite to-white px-4 text-center text-darknavy sm:px-6 lg:px-8">
              <div className="mx-auto max-w-3xl rounded-[2rem] bg-white/80 p-10 shadow-2xl shadow-slate-900/10 backdrop-blur-sm transition-all duration-200 ease-out hover:-translate-y-0.5">
                <h2 className="text-3xl font-bold leading-tight tracking-tight text-darknavy sm:text-4xl lg:text-5xl">
                  {slide.title}
                </h2>
                <p className="mt-6 text-lg leading-8 text-slate-600 sm:text-[18px]">
                  {slide.description}
                </p>
                <button className="mt-10 inline-flex rounded-full bg-primary px-8 py-4 text-base font-semibold text-white transition-all duration-200 ease-out hover:bg-blue-600 hover:scale-[1.02]">
                  {slide.action}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="absolute inset-x-0 bottom-6 flex justify-center gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Go to slide ${index + 1}`}
            onClick={() => goToSlide(index)}
            className={`h-3 w-3 rounded-full transition-all duration-200 ease-out ${
              index === activeIndex ? 'bg-white shadow-xl shadow-primary/40 scale-[1.02]' : 'bg-white/50 hover:bg-white hover:scale-[1.02]'
            }`}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={goPrev}
        className="absolute left-4 top-1/2 hidden -translate-y-1/2 rounded-full bg-white/90 p-3 shadow-lg shadow-slate-900/10 ring-1 ring-slate-200 transition-all duration-200 ease-out hover:bg-white hover:scale-[1.02] md:inline-flex"
        aria-label="Previous slide"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-darknavy" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 18 9 12l6-6" />
        </svg>
      </button>

      <button
        type="button"
        onClick={goNext}
        className="absolute right-4 top-1/2 hidden -translate-y-1/2 rounded-full bg-white/90 p-3 shadow-lg shadow-slate-900/10 ring-1 ring-slate-200 transition-all duration-200 ease-out hover:bg-white hover:scale-[1.02] md:inline-flex"
        aria-label="Next slide"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-darknavy" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>
    </section>
  );
}
