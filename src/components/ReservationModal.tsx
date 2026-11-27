import { useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';

interface ReservationModalProps {
  open: boolean;
  preselectedNote?: string;
  onClose: () => void;
}

export function ReservationModal({
  open,
  preselectedNote = '',
  onClose,
}: ReservationModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [date, setDate] = useState('2026-12-04');
  const [time, setTime] = useState('10:30');
  const [guests, setGuests] = useState('2 Guests');
  const [seating, setSeating] = useState('Travertine Tasting Bar');
  const [notes, setNotes] = useState(preselectedNote);
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  useEffect(() => {
    setNotes(preselectedNote);
  }, [preselectedNote]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const refCode = `MS-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedRef(refCode);
  };

  const handleResetAndClose = () => {
    setConfirmedRef(null);
    setName('');
    setEmail('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reservation-title"
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-[#11100F]/85 backdrop-blur-sm"
      onClick={handleResetAndClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#F4F0E8] text-[#241812] max-w-lg w-full border border-[#D9D0C3] p-7 sm:p-10 shadow-2xl max-h-[92vh] overflow-y-auto"
      >
        <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#D9D0C3]">
          <div>
            <span className="block text-[10px] uppercase tracking-[0.26em] text-[#C5A77D] mb-1">
              Table &amp; Counter Reservations
            </span>
            <h2 id="reservation-title" className="font-serif text-3xl text-[#241812]">
              Reserve Your Moment
            </h2>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close reservation dialog"
            className="w-10 h-10 inline-flex items-center justify-center border border-[#D9D0C3] text-[#241812] hover:bg-[#241812] hover:text-[#F4F0E8] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {confirmedRef ? (
          <div className="py-10 text-center space-y-5">
            <div className="w-12 h-12 mx-auto bg-[#241812] text-[#C5A77D] flex items-center justify-center">
              <Check className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs uppercase tracking-[0.22em] text-[#C5A77D] tabular-nums">
                Sample Request Reference · {confirmedRef}
              </span>
              <h3 className="font-serif text-3xl text-[#241812] mt-2">
                Reservation Requested
              </h3>
              <p className="text-sm text-[#493124] mt-3 max-w-sm mx-auto leading-relaxed">
                Thank you, {name}. Your sample table request for {guests} on {date} at{' '}
                {time} ({seating}) has been recorded for demonstration.
              </p>
            </div>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="px-8 py-3.5 bg-[#241812] text-[#F4F0E8] text-xs uppercase tracking-[0.2em] hover:bg-[#493124] transition-colors cursor-pointer"
            >
              Return To Salon
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="pt-6 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-[#493124] mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Camille Laurent"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D9D0C3] text-[#241812] focus:outline-none focus:border-[#241812]"
                />
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-[#493124] mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="guest@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D9D0C3] text-[#241812] focus:outline-none focus:border-[#241812]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-[#493124] mb-1.5">
                  Date
                </label>
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm bg-white border border-[#D9D0C3] text-[#241812] tabular-nums focus:outline-none focus:border-[#241812]"
                />
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-[#493124] mb-1.5">
                  Time
                </label>
                <select
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm bg-white border border-[#D9D0C3] text-[#241812] tabular-nums focus:outline-none focus:border-[#241812]"
                >
                  <option value="09:00">09:00</option>
                  <option value="10:30">10:30</option>
                  <option value="13:00">13:00</option>
                  <option value="15:30">15:30</option>
                  <option value="18:00">18:00</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-[#493124] mb-1.5">
                  Party
                </label>
                <select
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm bg-white border border-[#D9D0C3] text-[#241812] focus:outline-none focus:border-[#241812]"
                >
                  <option>1 Guest</option>
                  <option>2 Guests</option>
                  <option>3 Guests</option>
                  <option>4 Guests</option>
                  <option>Private Salon (6+)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.16em] text-[#493124] mb-1.5">
                Seating Preference
              </label>
              <select
                value={seating}
                onChange={(e) => setSeating(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D9D0C3] text-[#241812] focus:outline-none focus:border-[#241812]"
              >
                <option>Travertine Tasting Bar</option>
                <option>Main Architectural Salon</option>
                <option>Quiet Courtyard Window</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.16em] text-[#493124] mb-1.5">
                Tasting Notes or Requests
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Dietary preferences, pour-over flight, or quiet corner request"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D9D0C3] text-[#241812] focus:outline-none focus:border-[#241812]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-[#241812] text-[#F4F0E8] text-xs uppercase tracking-[0.22em] hover:bg-[#493124] transition-colors cursor-pointer min-h-[48px]"
            >
              Confirm Table Request
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
