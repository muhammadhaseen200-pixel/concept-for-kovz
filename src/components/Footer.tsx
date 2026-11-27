import { CafeContactConfig } from '../data/cafeData';

interface FooterProps {
  contact: CafeContactConfig;
  onNavigate: (id: string) => void;
  onOpenReservation: () => void;
}

export function Footer({ contact, onNavigate, onOpenReservation }: FooterProps) {
  return (
    <footer className="bg-[#11100F] text-[#D9D0C3] border-t border-[#F4F0E8]/12 pt-20 pb-10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#F4F0E8]/12">
          {/* Brand */}
          <div className="md:col-span-5 space-y-5">
            <div className="font-serif text-3xl tracking-[0.18em] text-[#F4F0E8]">
              KOVZ CONCEPT
            </div>
            <p className="text-sm text-[#D9D0C3]/75 max-w-sm leading-relaxed">
              An architectural sanctuary dedicated to single-estate coffee, ceremonial
              matcha, and small-batch French patisserie.
            </p>
            <button
              type="button"
              onClick={onOpenReservation}
              className="text-xs uppercase tracking-[0.2em] text-[#C5A77D] hover:text-[#F4F0E8] transition-colors border-b border-[#C5A77D]/50 pb-1 cursor-pointer"
            >
              Reserve Tasting Counter
            </button>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.24em] text-[#C5A77D]">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { id: 'hero', label: 'Home' },
                { id: 'story', label: 'Our Story' },
                { id: 'menu', label: 'Signature Menu' },
                { id: 'space', label: 'The Space' },
                { id: 'experience', label: 'The Experience' },
                { id: 'gallery', label: 'Gallery' },
                { id: 'contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="text-[#D9D0C3]/80 hover:text-[#F4F0E8] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="md:col-span-4 space-y-4 text-sm">
            <h3 className="text-[11px] uppercase tracking-[0.24em] text-[#C5A77D]">
              Salon &amp; Hours
            </h3>
            <div className="space-y-1 text-[#F4F0E8]">
              <div>{contact.addressLine1}</div>
              <div className="text-[#D9D0C3]/70 text-xs">{contact.addressLine2}</div>
            </div>
            <div className="space-y-1 text-[#D9D0C3]/80 tabular-nums pt-2">
              <div>{contact.hoursWeekdays}</div>
              <div>{contact.hoursWeekend}</div>
            </div>
            <div className="space-y-1 text-[#D9D0C3]/80 pt-2">
              <div>{contact.phone}</div>
              <div>{contact.email}</div>
              <div className="text-[#C5A77D]">{contact.instagram}</div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Decorative Wordmark */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#D9D0C3]/55">
          <span>
            &copy; {new Date().getFullYear()} Kovz Concept. Sample luxury hospitality
            showcase.
          </span>
          <span className="uppercase tracking-[0.2em]">
            Craft · Architecture · Quietude
          </span>
        </div>

        <div
          aria-hidden="true"
          className="mt-12 pt-4 border-t border-[#F4F0E8]/5 text-center font-serif text-[clamp(2.8rem,10vw,8.5rem)] leading-none tracking-[0.14em] text-[#F4F0E8]/[0.06] select-none overflow-hidden"
        >
          KOVZ CONCEPT
        </div>
      </div>
    </footer>
  );
}
