import React, { useState } from "react";

const heroSlides = [
  { src: "/assets/images/hero-home-solution.webp", title: "From Foundation to Finish" },
  { src: "/assets/gallery/72774.webp", title: "Contemporary Family Home" },
  { src: "/assets/gallery/72626.webp", title: "Residential Construction" },
  { src: "/assets/gallery/72588.webp", title: "Modern Glass Residence" },
];

export const HeroSection: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  return (
    <section
      id="hero"
      className="relative isolate min-h-[100svh] w-full overflow-hidden bg-[#171511] text-white"
    >
      {heroSlides.map((slide, index) => (
        <img
          key={slide.src}
          src={slide.src}
          alt=""
          aria-hidden="true"
          fetchPriority={index === 0 ? "high" : "auto"}
          className={`absolute inset-0 h-full min-h-[100svh] w-full object-cover object-center transition-opacity duration-1000 ease-in-out ${activeSlide === index ? "opacity-100" : "opacity-0"}`}
        />
      ))}

      {/* Subtle contrast keeps the hero copy and fixed navigation clear over each photo. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black/15" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/65 via-black/30 to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-black/45 to-transparent" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-7xl items-center px-6 pb-36 pt-32 md:px-12 md:pb-40">
        <div className="max-w-3xl space-y-6 md:space-y-7">
          <div className="inline-flex items-center gap-3">
            <span className="h-[2px] w-8 bg-[#C59A5A]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white md:text-xs">
              INTERIORS · CONSTRUCTION
            </span>
          </div>
          <h1 className="max-w-3xl font-serif text-5xl leading-[0.98] tracking-[-0.03em] text-white drop-shadow-[0_3px_12px_rgba(0,0,0,0.65)] md:text-6xl lg:text-7xl">
            From Foundation to Finish — Your Complete Home Solution.
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-[#F5F2EC] drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)] md:text-xl">
            One team. Every step. Your dream home.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a href="#projects" className="bg-[#C59A5A] px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#141210] transition-colors hover:bg-[#b08544]">
              Explore Projects
            </a>
            <a href="#enquiry" className="px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] text-white transition-colors hover:text-[#C59A5A]">
              Start a Project
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 right-6 z-20 flex items-center gap-2 md:bottom-8 md:right-12 md:gap-3">
        <span className="mr-2 hidden text-[10px] font-semibold uppercase tracking-[0.2em] text-white drop-shadow sm:block">
          {heroSlides[activeSlide].title}
        </span>
        {heroSlides.map((slide, index) => (
          <button
            key={slide.src}
            type="button"
            aria-label={`Show ${slide.title}`}
            aria-pressed={activeSlide === index}
            onPointerEnter={() => setActiveSlide(index)}
            onFocus={() => setActiveSlide(index)}
            onClick={() => setActiveSlide(index)}
            className={`h-12 w-16 overflow-hidden rounded-md border transition-all duration-300 md:h-14 md:w-20 ${activeSlide === index ? "border-[#D4AF50] ring-2 ring-[#D4AF50]/60" : "border-white/50 opacity-75 hover:opacity-100"}`}
          >
            <img src={slide.src} alt="" aria-hidden="true" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>
    </section>
  );
};
