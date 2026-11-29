import React, { useEffect, useState } from "react";
import { X } from "lucide-react";

const galleryGroups = [
  {
    category: "Interiors & Living",
    images: [
      ["72560", "Walnut Kitchen and Dining"], ["72562", "Sunlit Family Living Room"],
      ["72564", "Soft Neutral Lounge"], ["72566", "Formal Dining Room"],
      ["72568", "Open-Plan Dining and Living"], ["72570", "Wood-Finish Kitchen Storage"],
      ["72574", "Monochrome Tiled Entryway"], ["72664", "Glass Shower Bathroom"],
      ["72666", "Living Room with Garden Views"], ["72668", "Timber-Accented Lounge"],
      ["72670", "Landscaped Courtyard"], ["72672", "Warm-Toned Living Room"],
      ["72676", "Open Kitchen and Dining"], ["72678", "Covered Garden Patio"],
      ["72680", "Bright Family Room"], ["72684", "Patterned Bathroom Tilework"],
      ["72686", "Blue-Accented Bedroom"], ["72688", "Kitchen, Dining and Lounge"],
      ["72690", "Contemporary Bedroom"], ["72754", "Mirrored Wardrobe Joinery"],
      ["72756", "Dark Timber Wardrobe"], ["72758", "Bedroom with Timber Flooring"],
      ["72760", "Black-and-White Tiled Interior"], ["72762", "Panelled Wardrobe Doors"],
      ["72764", "Sliding Wardrobe Installation"], ["72766", "Modern Kitchen Cabinetry"],
    ],
  },
  {
    category: "Homes & Villas",
    images: [
      ["72572", "White Residence with Classical Verandah"], ["72576", "Two-Storey Family Home"],
      ["72578", "Urban Home Facade"], ["72582", "Blue-Lit Residence at Dusk"],
      ["72586", "Illuminated Contemporary Villa"], ["72588", "Glass-Balcony Residence"],
      ["72598", "Residence Before and After"], ["72602", "Villa Exterior and Interior Study"],
      ["72618", "Multi-Level Residence Facade"], ["72622", "Contemporary City Residence"],
      ["72628", "Brick-Finish Family Home"], ["72630", "Contemporary Villa Transformation"],
      ["72632", "Home Exterior Transformation"], ["72644", "Modern White Villa"],
      ["72650", "Urban Home Frontage"], ["72682", "Modern Villa at Night"],
      ["72692", "Villa Facade at Twilight"], ["72694", "Compact Contemporary Residence"],
      ["72696", "Ivory Two-Storey Villa"], ["72698", "White Family Residence"],
      ["72700", "Pastel Home Exterior"], ["72702", "Classic Villa Frontage"],
      ["72704", "Warm-Toned Urban Villa"], ["72706", "Yellow Villa Facade"],
      ["72708", "Modern Urban Residence"], ["72710", "Low-Rise Home Design"],
      ["72712", "Residence with Garden Frontage"], ["72714", "Landscaped Home Entrance"],
      ["72720", "Neighborhood Residence"], ["72748", "Apartment Facade at Night"],
      ["72750", "Illuminated Residential Frontage"], ["72752", "Residential Lights at Dusk"],
      ["72772", "Contemporary Home from the Street"], ["72774", "White Modern Villa Exterior"],
      ["72776", "Villa with Glass-Railed Balconies"], ["72778", "Wood-and-Glass Villa Design"],
      ["72780", "Colonnaded Residence Transformation"], ["72782", "White Colonnaded Villa"],
    ],
  },
  {
    category: "Construction Progress",
    images: [
      ["72590", "Apartment Structure Under Construction"], ["72594", "Concrete Frame at Street Level"],
      ["72600", "Scaffolded Masonry Facade"], ["72606", "Apartment Development in Progress"],
      ["72610", "Concrete-Frame Structure"], ["72614", "Multi-Storey Build in Progress"],
      ["72624", "Residential Concrete Frame"], ["72626", "Scaffolded Residential Facade"],
      ["72634", "Urban Home Under Construction"], ["72638", "Timber Scaffolding on Site"],
      ["72640", "Concrete Facade in Progress"], ["72642", "Masonry Structure in Progress"],
      ["72646", "Apartment Block Under Construction"], ["72648", "Home Structure at Build Stage"],
      ["72654", "Apartment Blocks at Structural Stage"], ["72656", "Residential Concrete Frames"],
      ["72658", "Multi-Level Facade Construction"], ["72660", "Building Shell in Progress"],
      ["72662", "Concrete Home Shell"], ["72732", "Urban Building in Progress"],
      ["72734", "Multi-Storey Construction Progress"], ["72736", "Facade Work in Progress"],
      ["72768", "Residential Exterior Under Construction"], ["72770", "Apartment Facade in Progress"],
    ],
  },
  {
    category: "Architectural Concepts",
    images: [
      ["72592", "Mid-Rise Apartment Concept"], ["72596", "Landscaped Apartment Elevation"],
      ["72604", "Illuminated Facade Study"], ["72608", "Contemporary Apartment Elevation"],
      ["72612", "Urban Apartment Design"], ["72616", "Balcony Apartment Concept"],
      ["72636", "Apartment Design Presentation"], ["72652", "Apartment Frontage at Dusk"],
      ["72674", "Contemporary Apartment Exterior"], ["72722", "Modern Apartment Facade"],
      ["72724", "Multi-Storey Residence Concept"], ["72726", "Balcony-Focused Apartment Design"],
      ["72728", "Dark-Finish Apartment Elevation"], ["72730", "Corner Residence Design"],
    ],
  },
  {
    category: "Apartments & Commercial",
    images: [
      ["72716", "Tree-Lined Residential Tower"], ["72718", "Urban Apartment Block"],
      ["72738", "Red-and-Blue Commercial Facade"], ["72740", "Commercial Building Exterior"],
      ["72742", "Glass Tower and Landscaped Entry"], ["72744", "Modern Glass Office Facade"],
      ["72746", "Urban Commercial Building"],
    ],
  },
];

const propertyImages = galleryGroups.flatMap(({ category, images }) =>
  images.map(([id, title]) => ({
    src: `/assets/gallery/${id}.webp`,
    title,
    category,
  })),
);

export const GalleryPage: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<(typeof propertyImages)[number] | null>(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const categories = ["All", ...galleryGroups.map((group) => group.category)];
  const visibleImages = activeCategory === "All"
    ? propertyImages
    : propertyImages.filter((item) => item.category === activeCategory);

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
        <p className="max-w-2xl text-sm md:text-base leading-relaxed text-[#B5ABA0] mb-8">Browse our interiors, homes, active construction, and architectural concepts. Select any image to view it larger.</p>
        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter gallery by category">
          {categories.map((category) => {
            const count = category === "All"
              ? propertyImages.length
              : propertyImages.filter((item) => item.category === category).length;
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-4 py-2 text-xs transition-colors ${isActive ? "border-[#D4AF50] bg-[#D4AF50] text-[#141210]" : "border-white/15 bg-[#1D1B18] text-[#D8D0C4] hover:border-[#D4AF50]/60 hover:text-white"}`}
              >
                {category} <span className="ml-1 opacity-70">{count}</span>
              </button>
            );
          })}
        </div>
        <p className="mb-5 text-xs uppercase tracking-[0.18em] text-[#A89F91]">Showing {visibleImages.length} images</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleImages.map((item) => (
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
              <span className="block p-4">
                <span className="mb-1 block text-[10px] uppercase tracking-[0.18em] text-[#C5A880]">{item.category}</span>
                <span className="font-serif text-lg text-white">{item.title}</span>
              </span>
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
