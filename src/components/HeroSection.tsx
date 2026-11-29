import React, { useRef, useState } from "react";

const heroSlides = [
  { src: "/assets/gallery/72774.webp", title: "Contemporary Family Home" },
  { src: "/assets/gallery/72572.webp", title: "Colonnaded Residence" },
  { src: "/assets/gallery/72712.webp", title: "Garden-Fronted Villa" },
  { src: "/assets/gallery/72576.webp", title: "Two-Storey Family Home" },
];

export const HeroSection: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const lastPointer = useRef<{ x: number; y: number; changedAt: number } | null>(null);

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch") return;

    const now = Date.now();
    const previous = lastPointer.current;
    const current = { x: event.clientX, y: event.clientY, changedAt: now };

    if (!previous) {
      lastPointer.current = current;
      return;
    }

    const distance = Math.hypot(current.x - previous.x, current.y - previous.y);
    if (distance >= 72 && now - previous.changedAt >= 650) {
      setActiveSlide((index) => (index + 1) % heroSlides.length);
      lastPointer.current = current;
    }
  };

  const handleTouchExplore = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "touch") return;
    if ((event.target as HTMLElement).closest("a, button")) return;
    setActiveSlide((index) => (index + 1) % heroSlides.length);
  };

  return (
    <section
      id="hero"
      className="relative isolate min-h-[100svh] w-full overflow-hidden bg-[#171511] text-white"
      onPointerMove={handlePointerMove}
      onPointerUp={handleTouchExplore}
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

      <div className="absolute bottom-7 right-6 z-20 flex items-center gap-3 md:bottom-9 md:right-12">
        <span className="hidden text-[10px] font-semibold uppercase tracking-[0.2em] text-white drop-shadow sm:block">
          Move your cursor to explore homes
        </span>
        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white drop-shadow sm:hidden">
          Tap to explore homes
        </span>
        <span className="flex gap-1.5" aria-hidden="true">
          {heroSlides.map((slide, index) => (
            <span
              key={slide.src}
              className={`h-1.5 rounded-full transition-all duration-300 ${activeSlide === index ? "w-7 bg-[#D4AF50]" : "w-1.5 bg-white/70"}`}
            />
          ))}
        </span>
      </div>
    </section>
  );
};
