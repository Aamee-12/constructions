import React, { useEffect, useState } from "react";
import { X } from "lucide-react";

const propertyImages = [
  "72560", "72562", "72564", "72566", "72568", "72570", "72572", "72574", "72576", "72578",
  "72582", "72586", "72588", "72590", "72592", "72594", "72596", "72598", "72600", "72602",
  "72604", "72606", "72608", "72610", "72612", "72614", "72616", "72618", "72622", "72624",
  "72626", "72628", "72630", "72632", "72634", "72636", "72638", "72640", "72642", "72644",
  "72646", "72648", "72650", "72652", "72654", "72656", "72658", "72660", "72662", "72664",
  "72666", "72668", "72670", "72672", "72674", "72676", "72678", "72680", "72682", "72684",
  "72686", "72688", "72690", "72692", "72694", "72696", "72698", "72700", "72702", "72704",
  "72706", "72708", "72710", "72712", "72714", "72716", "72718", "72720", "72722", "72724",
  "72726", "72728", "72730", "72732", "72734", "72736", "72738", "72740", "72742", "72744",
  "72746", "72748", "72750", "72752", "72754", "72756", "72758", "72760", "72762", "72764",
  "72766", "72768", "72770", "72772", "72774", "72776", "72778", "72780", "72782",
].map((id, index) => ({
  src: `/assets/gallery/${id}.webp`,
  title: `Project Image ${String(index + 1).padStart(2, "0")}`,
}));

export const GalleryPage: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<(typeof propertyImages)[number] | null>(null);

  useEffect(() => {
    if (!selectedImage) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedImage(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [selectedImage]);

  return (
    <main className="min-h-screen bg-[#141210] text-[#EBE4D8]">
      <header className="flex items-center justify-between px-6 md:px-12 py-6 border-b border-white/10">
        <a href="/" aria-label="HM Constructions and Interiors home"><img src="/assets/logo.png" alt="HM Constructions and Interiors" className="h-10 w-auto" /></a>
        <a href="/" className="text-xs uppercase tracking-[0.2em] text-[#D4AF50] hover:text-white">Home</a>
      </header>
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
        <span className="text-xs uppercase tracking-[0.26em] text-[#C5A880] font-bold">HM Constructions & Interiors</span>
        <h1 className="font-serif text-5xl md:text-7xl mt-3 mb-5">Property Gallery</h1>
        <p className="max-w-2xl text-sm md:text-base leading-relaxed text-[#B5ABA0] mb-12">Explore our completed homes, design views, and residential work in progress. Select any image to view it larger.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {propertyImages.map((item) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setSelectedImage(item)}
              aria-label={`View ${item.title}`}
              className="group text-left overflow-hidden rounded-xl border border-white/10 bg-[#1D1B18] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF50]"
            >
              <span className="block overflow-hidden">
                <img src={item.src} alt={item.title} loading="lazy" className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-105" />
              </span>
              <span className="block p-4 font-serif text-lg text-white">{item.title}</span>
            </button>
          ))}
        </div>
      </section>

      {selectedImage && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8" role="dialog" aria-modal="true" aria-label={selectedImage.title}>
          <button type="button" className="absolute inset-0 bg-black/90" onClick={() => setSelectedImage(null)} aria-label="Close image preview" />
          <button type="button" onClick={() => setSelectedImage(null)} aria-label="Close preview" className="absolute right-4 top-4 z-10 rounded-full border border-white/30 bg-black/60 p-3 text-white hover:bg-black">
            <X className="h-5 w-5" />
          </button>
          <img src={selectedImage.src} alt={selectedImage.title} className="relative z-[1] max-h-[88vh] max-w-[92vw] object-contain shadow-2xl" />
          <p className="absolute bottom-4 left-4 z-10 text-sm text-white drop-shadow">{selectedImage.title}</p>
        </div>
      )}
    </main>
  );
};
