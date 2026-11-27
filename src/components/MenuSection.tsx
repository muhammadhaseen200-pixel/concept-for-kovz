import { useMemo, useState, useEffect } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import {
  MENU_CATEGORIES,
  MenuCategory,
  MenuItem,
  SAMPLE_MENU_ITEMS,
} from '../data/cafeData';
import { MediaImage } from './MediaImage';

interface MenuSectionProps {
  onReserveForItem: (itemName: string) => void;
}

export function MenuSection({ onReserveForItem }: MenuSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>('All');
  const [activeItem, setActiveItem] = useState<MenuItem | null>(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return SAMPLE_MENU_ITEMS;
    return SAMPLE_MENU_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    if (!activeItem) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveItem(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeItem]);

  return (
    <section
      id="menu"
      className="relative bg-[#F4F0E8] text-[#241812] py-24 md:py-32 lg:py-36 border-b border-[#D9D0C3]"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#D9D0C3]">
          <div>
            <div className="flex items-center gap-4 text-xs uppercase tracking-[0.28em] text-[#493124]/80 mb-4">
              <span>03</span>
              <span className="w-10 h-[1px] bg-[#C5A77D]" aria-hidden="true" />
              <span>Signature Menu</span>
            </div>
            <h2
              className="font-serif font-normal leading-[1.04] tracking-[-0.02em] text-balance"
              style={{ fontSize: 'clamp(2.4rem, 4.5vw, 4.25rem)' }}
            >
              Curated Provisions &amp; Pours.
            </h2>
          </div>

          <p className="text-xs text-[#493124]/75 max-w-sm leading-relaxed">
            Sample seasonal offerings with indicative pricing—all menu items, origins,
            and prices are structured for effortless customization to your house program.
          </p>
        </div>

        {/* Interactive Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Menu Categories"
          className="flex items-center gap-2 sm:gap-3 overflow-x-auto no-scrollbar py-6 border-b border-[#D9D0C3]"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2.5 text-xs uppercase tracking-[0.16em] whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#241812] min-h-[40px] ${
                  isActive
                    ? 'bg-[#241812] text-[#F4F0E8]'
                    : 'bg-transparent text-[#493124] hover:text-[#241812] border border-[#D9D0C3] hover:border-[#241812]/40'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Editorial Menu Grid */}
        <div
          key={selectedCategory}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 pt-12 animate-[fadeSlide_0.45s_cubic-bezier(0.16,1,0.3,1)]"
        >
          {filteredItems.map((item) => (
            <article
              key={item.id}
              onClick={() => setActiveItem(item)}
              data-cursor="view"
              className="group cursor-pointer flex flex-col border-b border-[#D9D0C3] pb-8 transition-transform duration-300"
            >
              {/* 4:3 Photography Frame */}
              <div className="aspect-[4/3] w-full overflow-hidden mb-5 bg-[#241812]/5">
                <div className="w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]">
                  <MediaImage
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full"
                    fallbackTitle={item.name}
                  />
                </div>
              </div>

              {/* Clean Unboxed Metadata */}
              <div className="flex items-center justify-between gap-4 text-[11px] uppercase tracking-[0.18em] text-[#493124]/75 mb-2">
                <span className="truncate">{item.category}</span>
                <span className="shrink-0 tabular-nums text-[#241812] font-medium">
                  ${item.price.toFixed(2)}
                </span>
              </div>

              {/* Product Title & Action Indicator */}
              <div className="flex items-start justify-between gap-3 mb-2">
                <h3 className="font-serif text-2xl text-[#241812] group-hover:text-[#493124] transition-colors leading-snug">
                  {item.name}
                </h3>
                <ArrowUpRight
                  className="w-4 h-4 text-[#C5A77D] shrink-0 mt-1.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                  strokeWidth={1.5}
                />
              </div>

              <p className="text-sm text-[#493124]/85 leading-relaxed mb-4 line-clamp-2">
                {item.description}
              </p>

              {/* Unboxed Tasting Notes */}
              <div className="mt-auto pt-3 border-t border-[#D9D0C3]/60 text-xs text-[#493124]/75 truncate">
                {item.tastingNotes}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Interactive Product Tasting Sheet Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="menu-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#11100F]/80 backdrop-blur-sm"
          onClick={() => setActiveItem(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#F4F0E8] text-[#241812] max-w-3xl w-full grid grid-cols-1 md:grid-cols-12 border border-[#D9D0C3] overflow-hidden shadow-2xl"
          >
            <div className="md:col-span-6 aspect-[4/3] md:aspect-auto md:h-full">
              <MediaImage
                src={activeItem.image}
                alt={activeItem.name}
                className="w-full h-full"
                fallbackTitle={activeItem.name}
              />
            </div>

            <div className="md:col-span-6 p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4 mb-5">
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#493124]/75">
                    {activeItem.category} · {activeItem.originNote}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveItem(null)}
                    aria-label="Close tasting sheet"
                    className="w-9 h-9 inline-flex items-center justify-center border border-[#D9D0C3] text-[#241812] hover:bg-[#241812] hover:text-[#F4F0E8] transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <h3
                  id="menu-modal-title"
                  className="font-serif text-3xl text-[#241812] mb-2"
                >
                  {activeItem.name}
                </h3>

                <div className="font-serif text-2xl text-[#493124] tabular-nums mb-5">
                  ${activeItem.price.toFixed(2)}{' '}
                  <span className="font-sans text-[11px] uppercase tracking-[0.16em] text-[#493124]/60 ml-2">
                    Sample Menu Price
                  </span>
                </div>

                <p className="text-sm text-[#493124] leading-relaxed mb-6">
                  {activeItem.description}
                </p>

                <dl className="space-y-3 border-t border-[#D9D0C3] pt-5 text-xs">
                  <div className="flex justify-between gap-4">
                    <dt className="uppercase tracking-[0.16em] text-[#493124]/70">
                      Notes
                    </dt>
                    <dd className="text-right text-[#241812] font-medium">
                      {activeItem.tastingNotes}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="uppercase tracking-[0.16em] text-[#493124]/70">
                      Craft
                    </dt>
                    <dd className="text-right text-[#241812]">
                      {activeItem.preparation}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="uppercase tracking-[0.16em] text-[#493124]/70">
                      Pairing
                    </dt>
                    <dd className="text-right text-[#241812] italic font-serif text-sm">
                      {activeItem.pairing}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="pt-7 mt-6 border-t border-[#D9D0C3]">
                <button
                  type="button"
                  onClick={() => {
                    const name = activeItem.name;
                    setActiveItem(null);
                    onReserveForItem(name);
                  }}
                  className="w-full py-3.5 bg-[#241812] text-[#F4F0E8] text-xs uppercase tracking-[0.2em] hover:bg-[#493124] transition-colors cursor-pointer min-h-[44px]"
                >
                  Reserve Tasting Table
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
