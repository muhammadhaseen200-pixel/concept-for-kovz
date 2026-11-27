import { useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

export function ContactModal({ open, onClose }: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Private Event & Salon Buyout');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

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
    setSent(true);
  };

  const handleClose = () => {
    setSent(false);
    setName('');
    setEmail('');
    setMessage('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-[#11100F]/85 backdrop-blur-sm"
      onClick={handleClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#F4F0E8] text-[#241812] max-w-lg w-full border border-[#D9D0C3] p-7 sm:p-10 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#D9D0C3]">
          <div>
            <span className="block text-[10px] uppercase tracking-[0.26em] text-[#C5A77D] mb-1">
              Salon Concierge
            </span>
            <h2 id="contact-modal-title" className="font-serif text-3xl text-[#241812]">
              Direct Inquiry
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close contact dialog"
            className="w-10 h-10 inline-flex items-center justify-center border border-[#D9D0C3] text-[#241812] hover:bg-[#241812] hover:text-[#F4F0E8] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {sent ? (
          <div className="py-10 text-center space-y-5">
            <div className="w-12 h-12 mx-auto bg-[#241812] text-[#C5A77D] flex items-center justify-center">
              <Check className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-serif text-3xl text-[#241812]">
                Message Received
              </h3>
              <p className="text-sm text-[#493124] mt-3 max-w-sm mx-auto leading-relaxed">
                Thank you, {name}. Your concierge note regarding {topic} has been
                captured for demonstration.
              </p>
            </div>
            <button
              type="button"
              onClick={handleClose}
              className="px-8 py-3.5 bg-[#241812] text-[#F4F0E8] text-xs uppercase tracking-[0.2em] hover:bg-[#493124] transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="pt-6 space-y-5">
            <div>
              <label className="block text-[11px] uppercase tracking-[0.16em] text-[#493124] mb-1.5">
                Your Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Kenji Takahashi"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D9D0C3] text-[#241812] focus:outline-none focus:border-[#241812]"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.16em] text-[#493124] mb-1.5">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D9D0C3] text-[#241812] focus:outline-none focus:border-[#241812]"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.16em] text-[#493124] mb-1.5">
                Subject
              </label>
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D9D0C3] text-[#241812] focus:outline-none focus:border-[#241812]"
              >
                <option>Private Event &amp; Salon Buyout</option>
                <option>Wholesale Micro-Lot Roasting</option>
                <option>Press &amp; Editorial Inquiry</option>
                <option>General Hospitality</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.16em] text-[#493124] mb-1.5">
                Message
              </label>
              <textarea
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your preferred dates, inquiry details, or bespoke requests..."
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D9D0C3] text-[#241812] focus:outline-none focus:border-[#241812]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-[#241812] text-[#F4F0E8] text-xs uppercase tracking-[0.22em] hover:bg-[#493124] transition-colors cursor-pointer min-h-[48px]"
            >
              Send Concierge Note
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
