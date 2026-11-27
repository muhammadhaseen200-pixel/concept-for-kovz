import { useState } from 'react';
import { Check, Compass, Edit3, Mail, MapPin, Phone, Plus, Minus } from 'lucide-react';
import { CafeContactConfig } from '../data/cafeData';
import { MagneticButton } from './MagneticButton';

interface LocationContactSectionProps {
  contact: CafeContactConfig;
  onUpdateContact: (updated: CafeContactConfig) => void;
  onOpenContactModal: () => void;
  onOpenReservation: () => void;
}

export function LocationContactSection({
  contact,
  onUpdateContact,
  onOpenContactModal,
  onOpenReservation,
}: LocationContactSectionProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<CafeContactConfig>(contact);
  const [mapZoom, setMapZoom] = useState(1);
  const [directionsShown, setDirectionsShown] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateContact(draft);
    setEditing(false);
  };

  return (
    <section
      id="contact"
      className="relative bg-[#F4F0E8] text-[#241812] py-24 md:py-32 lg:py-36"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#D9D0C3]">
          <div>
            <div className="flex items-center gap-4 text-xs uppercase tracking-[0.28em] text-[#493124]/80 mb-4">
              <span>08</span>
              <span className="w-10 h-[1px] bg-[#C5A77D]" aria-hidden="true" />
              <span>Location &amp; Contact</span>
            </div>
            <h2
              className="font-serif font-normal leading-[1.04] tracking-[-0.02em] text-balance"
              style={{ fontSize: 'clamp(2.4rem, 4.5vw, 4.25rem)' }}
            >
              Visit The Salon.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              setDraft(contact);
              setEditing((prev) => !prev);
            }}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#493124] hover:text-[#241812] border border-[#D9D0C3] px-4 py-2.5 transition-colors cursor-pointer self-start md:self-auto"
          >
            <Edit3 className="w-3.5 h-3.5 text-[#C5A77D]" />
            <span>{editing ? 'Cancel Editing' : 'Edit Sample Details'}</span>
          </button>
        </div>

        {/* Split Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-12 items-stretch">
          {/* Left: Editable Contact Details */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            {editing ? (
              <form
                onSubmit={handleSave}
                className="space-y-4 p-6 border border-[#D9D0C3] bg-[#FBF8F3]"
              >
                <p className="text-xs uppercase tracking-[0.18em] text-[#493124]/75 mb-2">
                  Customize Café Contact Fields
                </p>

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.16em] text-[#493124] mb-1">
                    Address Line 1
                  </label>
                  <input
                    type="text"
                    value={draft.addressLine1}
                    onChange={(e) =>
                      setDraft({ ...draft, addressLine1: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm bg-white border border-[#D9D0C3] text-[#241812] focus:outline-none focus:border-[#241812]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.16em] text-[#493124] mb-1">
                    District / City
                  </label>
                  <input
                    type="text"
                    value={draft.addressLine2}
                    onChange={(e) =>
                      setDraft({ ...draft, addressLine2: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm bg-white border border-[#D9D0C3] text-[#241812] focus:outline-none focus:border-[#241812]"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.16em] text-[#493124] mb-1">
                      Phone
                    </label>
                    <input
                      type="text"
                      value={draft.phone}
                      onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#D9D0C3] text-[#241812] focus:outline-none focus:border-[#241812]"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.16em] text-[#493124] mb-1">
                      Instagram
                    </label>
                    <input
                      type="text"
                      value={draft.instagram}
                      onChange={(e) =>
                        setDraft({ ...draft, instagram: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm bg-white border border-[#D9D0C3] text-[#241812] focus:outline-none focus:border-[#241812]"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.16em] text-[#493124] mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    value={draft.email}
                    onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#D9D0C3] text-[#241812] focus:outline-none focus:border-[#241812]"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.16em] text-[#493124] mb-1">
                      Weekday Hours
                    </label>
                    <input
                      type="text"
                      value={draft.hoursWeekdays}
                      onChange={(e) =>
                        setDraft({ ...draft, hoursWeekdays: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm bg-white border border-[#D9D0C3] text-[#241812] focus:outline-none focus:border-[#241812]"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.16em] text-[#493124] mb-1">
                      Weekend Hours
                    </label>
                    <input
                      type="text"
                      value={draft.hoursWeekend}
                      onChange={(e) =>
                        setDraft({ ...draft, hoursWeekend: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm bg-white border border-[#D9D0C3] text-[#241812] focus:outline-none focus:border-[#241812]"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#241812] text-[#F4F0E8] text-xs uppercase tracking-[0.2em] hover:bg-[#493124] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Check className="w-4 h-4 text-[#C5A77D]" />
                  <span>Apply Details</span>
                </button>
              </form>
            ) : (
              <dl className="divide-y divide-[#D9D0C3] border-y border-[#D9D0C3]">
                <div className="py-5 grid grid-cols-12 gap-4">
                  <dt className="col-span-4 text-[11px] uppercase tracking-[0.2em] text-[#493124]/70">
                    Address
                  </dt>
                  <dd className="col-span-8 text-sm sm:text-base text-[#241812]">
                    <div className="font-serif text-xl">{contact.addressLine1}</div>
                    <div className="text-xs text-[#493124]/80 mt-0.5">
                      {contact.addressLine2}
                    </div>
                  </dd>
                </div>

                <div className="py-5 grid grid-cols-12 gap-4">
                  <dt className="col-span-4 text-[11px] uppercase tracking-[0.2em] text-[#493124]/70">
                    Hours
                  </dt>
                  <dd className="col-span-8 text-sm text-[#241812] space-y-1 tabular-nums">
                    <div>{contact.hoursWeekdays}</div>
                    <div>{contact.hoursWeekend}</div>
                  </dd>
                </div>

                <div className="py-5 grid grid-cols-12 gap-4">
                  <dt className="col-span-4 text-[11px] uppercase tracking-[0.2em] text-[#493124]/70">
                    Telephone
                  </dt>
                  <dd className="col-span-8 text-sm text-[#241812] tabular-nums inline-flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-[#C5A77D]" />
                    <span>{contact.phone}</span>
                  </dd>
                </div>

                <div className="py-5 grid grid-cols-12 gap-4">
                  <dt className="col-span-4 text-[11px] uppercase tracking-[0.2em] text-[#493124]/70">
                    Concierge
                  </dt>
                  <dd className="col-span-8 text-sm text-[#241812] inline-flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-[#C5A77D]" />
                    <span>{contact.email}</span>
                  </dd>
                </div>

                <div className="py-5 grid grid-cols-12 gap-4">
                  <dt className="col-span-4 text-[11px] uppercase tracking-[0.2em] text-[#493124]/70">
                    Instagram
                  </dt>
                  <dd className="col-span-8 text-sm text-[#241812]">
                    {contact.instagram}
                  </dd>
                </div>
              </dl>
            )}

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <MagneticButton
                onClick={onOpenReservation}
                className="px-7 py-4 bg-[#241812] text-[#F4F0E8] text-xs uppercase tracking-[0.2em] hover:bg-[#493124] transition-colors min-h-[48px]"
              >
                Reserve a Table
              </MagneticButton>
              <MagneticButton
                onClick={onOpenContactModal}
                className="px-7 py-4 border border-[#241812]/35 text-[#241812] text-xs uppercase tracking-[0.2em] hover:border-[#241812] transition-colors min-h-[48px]"
              >
                Send Inquiry
              </MagneticButton>
            </div>
          </div>

          {/* Right: Architectural Map Integration Placeholder */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative flex-1 min-h-[380px] sm:min-h-[440px] bg-[#241812] text-[#F4F0E8] border border-[#241812] overflow-hidden flex flex-col justify-between p-6">
              {/* Architectural Grid Map SVG */}
              <svg
                aria-hidden="true"
                viewBox="0 0 800 500"
                className="absolute inset-0 w-full h-full object-cover opacity-80 transition-transform duration-500 ease-out"
                style={{ transform: `scale(${mapZoom})` }}
              >
                <rect width="800" height="500" fill="#1B130F" />
                {/* Architectural blocks */}
                <g fill="#251A14" stroke="#3B291F" strokeWidth="1">
                  <rect x="40" y="40" width="160" height="110" />
                  <rect x="230" y="40" width="210" height="110" />
                  <rect x="470" y="40" width="150" height="150" />
                  <rect x="650" y="40" width="110" height="150" />
                  <rect x="40" y="180" width="160" height="150" />
                  <rect x="230" y="180" width="210" height="120" />
                  <rect x="470" y="220" width="290" height="110" />
                  <rect x="40" y="360" width="280" height="100" />
                  <rect x="350" y="330" width="240" height="130" />
                  <rect x="620" y="360" width="140" height="100" />
                </g>
                {/* Primary avenues */}
                <g stroke="#C5A77D" strokeOpacity="0.22" strokeWidth="2">
                  <line x1="0" y1="165" x2="800" y2="165" />
                  <line x1="0" y1="345" x2="800" y2="345" />
                  <line x1="215" y1="0" x2="215" y2="500" />
                  <line x1="455" y1="0" x2="455" y2="500" />
                </g>
                {/* Courtyard plaza circle */}
                <circle
                  cx="455"
                  cy="165"
                  r="34"
                  fill="#1B130F"
                  stroke="#C5A77D"
                  strokeOpacity="0.45"
                  strokeWidth="1.5"
                />
                {/* Route highlight when directions active */}
                {directionsShown && (
                  <path
                    d="M 110 345 L 215 345 L 215 165 L 400 165"
                    fill="none"
                    stroke="#C5A77D"
                    strokeWidth="3"
                    strokeDasharray="6 6"
                  />
                )}
              </svg>

              {/* Map Header Overlay */}
              <div className="relative z-10 flex items-center justify-between gap-4">
                <div className="bg-[#11100F]/90 border border-[#C5A77D]/30 px-4 py-2 text-[11px] uppercase tracking-[0.2em] text-[#D9D0C3]">
                  Interactive Map Placeholder · Architectural District
                </div>

                <div className="flex items-center border border-[#F4F0E8]/20 bg-[#11100F]/90">
                  <button
                    type="button"
                    aria-label="Zoom out map"
                    onClick={() => setMapZoom((z) => Math.max(1, +(z - 0.15).toFixed(2)))}
                    className="w-9 h-9 inline-flex items-center justify-center text-[#F4F0E8] hover:text-[#C5A77D] cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Zoom in map"
                    onClick={() => setMapZoom((z) => Math.min(1.45, +(z + 0.15).toFixed(2)))}
                    className="w-9 h-9 inline-flex items-center justify-center border-l border-[#F4F0E8]/20 text-[#F4F0E8] hover:text-[#C5A77D] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Center Pin Marker */}
              <div className="relative z-10 my-auto flex flex-col items-center pointer-events-none">
                <div className="w-11 h-11 rounded-full bg-[#C5A77D] text-[#11100F] flex items-center justify-center shadow-lg">
                  <MapPin className="w-5 h-5" strokeWidth={1.75} />
                </div>
                <div className="mt-2 bg-[#11100F]/95 border border-[#C5A77D]/40 px-4 py-1.5 text-center">
                  <span className="block font-serif text-base text-[#F4F0E8]">
                    KOVZ CONCEPT
                  </span>
                  <span className="block text-[10px] uppercase tracking-[0.18em] text-[#C5A77D]">
                    {contact.addressLine1}
                  </span>
                </div>
              </div>

              {/* Bottom Map Action Bar */}
              <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#11100F]/90 border border-[#F4F0E8]/15 p-4">
                <div className="text-xs text-[#D9D0C3]">
                  {directionsShown ? (
                    <span>
                      Suggested approach: 4 min walk north along Promenade Archive to the
                      courtyard portico.
                    </span>
                  ) : (
                    <span>
                      Valet &amp; private courtyard access available for reserved tasting
                      guests.
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setDirectionsShown((prev) => !prev)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#C5A77D] text-[#11100F] text-[11px] uppercase tracking-[0.18em] font-medium hover:bg-[#F4F0E8] transition-colors shrink-0 cursor-pointer"
                >
                  <Compass className="w-3.5 h-3.5" />
                  <span>{directionsShown ? 'Hide Route' : 'Get Directions'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
