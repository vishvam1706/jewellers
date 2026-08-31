'use client';
import React, { useState } from 'react';
import { CloseIcon, CheckIcon, CalendarIcon, ClockIcon, CrownIcon } from './Icons';
import NJLogo from './NJLogo';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AppointmentModal({ isOpen, onClose }: AppointmentModalProps) {
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: 'Royal Bridal Trousseau',
    date: '',
    time: '11:30 AM (Morning Suite)',
    notes: '',
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('success');
  };

  const handleReset = () => {
    setStep('form');
    setFormData({
      name: '',
      phone: '',
      service: 'Royal Bridal Trousseau',
      date: '',
      time: '11:30 AM (Morning Suite)',
      notes: '',
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-[#14051a]/80 backdrop-blur-md transition-opacity duration-300">
      <div className="relative w-full max-w-[560px] bg-[#ffffff] border border-gold/40 shadow-[0_25px_60px_rgba(42,8,53,0.3)] rounded-sm overflow-hidden p-6 md:p-10 max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-[#5a4860] hover:text-[#2a0835] bg-transparent border-0 cursor-pointer transition-colors"
          aria-label="Close modal"
        >
          <CloseIcon size={20} />
        </button>

        {step === 'form' ? (
          <div>
            {/* Header */}
            <div className="flex flex-col items-center text-center mb-8">
              <NJLogo size={52} variant="emblem" className="mb-3 ring-1 ring-gold/40 shadow-xs" />
              <p className="font-sans text-[0.6rem] tracking-[0.25em] uppercase text-[#8c6510] font-semibold">
                Private Viewing &amp; Bridal Styling
              </p>
              <h2 className="font-serif text-[1.8rem] md:text-[2.2rem] text-[#2a0835] font-light mt-1">
                Reserve A VIP Suite
              </h2>
              <div className="w-12 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mt-3" />
              <p className="font-sans text-[0.84rem] text-[#5a4860] mt-3 max-w-[400px]">
                Enjoy a private, one-on-one bridal styling experience with our senior jewellery curators at Jubilee Hills.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              <div>
                <label className="block font-sans text-[0.68rem] tracking-[0.15em] uppercase text-[#2a0835] font-medium mb-1.5">
                  Consultation Interest
                </label>
                <select
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#faf6f0] border border-gold/30 rounded-sm font-sans text-[0.88rem] text-[#2a0835] focus:outline-none focus:border-gold"
                >
                  <option value="Royal Bridal Trousseau">Royal Bridal Trousseau &amp; Harams</option>
                  <option value="Nizami Jadau & Polki">Nizami Jadau &amp; Uncut Polki Diamonds</option>
                  <option value="Solitaire Engagement Rings">GIA/IGI Solitaire Diamond Rings</option>
                  <option value="Bespoke Karigar Commission">Bespoke Karigar Custom Design / Heirloom Redesign</option>
                  <option value="Antique Temple Gold">22K Antique Nakshi Temple Jewellery</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-sans text-[0.68rem] tracking-[0.15em] uppercase text-[#2a0835] font-medium mb-1.5">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Smt. Radhika Reddy"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#faf6f0] border border-gold/30 rounded-sm font-sans text-[0.88rem] text-[#2a0835] focus:outline-none focus:border-gold"
                  />
                </div>
                <div>
                  <label className="block font-sans text-[0.68rem] tracking-[0.15em] uppercase text-[#2a0835] font-medium mb-1.5">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#faf6f0] border border-gold/30 rounded-sm font-sans text-[0.88rem] text-[#2a0835] focus:outline-none focus:border-gold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-sans text-[0.68rem] tracking-[0.15em] uppercase text-[#2a0835] font-medium mb-1.5">
                    Preferred Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#faf6f0] border border-gold/30 rounded-sm font-sans text-[0.88rem] text-[#2a0835] focus:outline-none focus:border-gold"
                  />
                </div>
                <div>
                  <label className="block font-sans text-[0.68rem] tracking-[0.15em] uppercase text-[#2a0835] font-medium mb-1.5">
                    Preferred Time Slot
                  </label>
                  <select
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#faf6f0] border border-gold/30 rounded-sm font-sans text-[0.88rem] text-[#2a0835] focus:outline-none focus:border-gold"
                  >
                    <option value="11:30 AM (Morning Suite)">11:30 AM (Morning Suite)</option>
                    <option value="02:30 PM (Afternoon Suite)">02:30 PM (Afternoon Suite)</option>
                    <option value="05:30 PM (Evening Suite)">05:30 PM (Evening Suite)</option>
                    <option value="07:00 PM (Late Evening Suite)">07:00 PM (Late Evening Suite)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-sans text-[0.68rem] tracking-[0.15em] uppercase text-[#2a0835] font-medium mb-1.5">
                  Special Notes / Wedding Date (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="Tell us about your wedding outfit colour, budget, or family heirloom details..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-3.5 py-2 bg-[#faf6f0] border border-gold/30 rounded-sm font-sans text-[0.88rem] text-[#2a0835] focus:outline-none focus:border-gold"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 mt-4 bg-gradient-to-r from-gold-light via-gold to-[#a17714] text-[#2a0835] font-sans text-[0.72rem] tracking-[0.2em] font-semibold uppercase rounded-sm border-0 cursor-pointer shadow-[0_4px_20px_rgba(212,175,55,0.35)] hover:scale-[1.01] transition-transform"
              >
                Confirm VIP Appointment Request
              </button>
            </form>
          </div>
        ) : (
          <div className="flex flex-col items-center text-center py-6">
            <div className="w-16 h-16 rounded-full bg-[#f3e8ff] border border-gold flex items-center justify-center mb-5 text-[#4a154b]">
              <CheckIcon size={32} color="#4a154b" />
            </div>
            <p className="font-sans text-[0.62rem] tracking-[0.25em] uppercase text-[#8c6510] font-semibold">
              Reservation Received
            </p>
            <h3 className="font-serif text-[2rem] text-[#2a0835] font-light mt-1 mb-3">
              We Look Forward To Welcoming You
            </h3>
            <p className="font-sans text-[0.88rem] text-[#5a4860] max-w-[380px] leading-relaxed mb-6">
              Thank you, <strong className="text-[#2a0835]">{formData.name}</strong>. Our senior bridal concierge will call you on <strong className="text-[#2a0835]">{formData.phone}</strong> to confirm your private suite appointment at our Jubilee Hills atelier.
            </p>
            <div className="p-4 bg-[#faf6f0] border border-gold/30 rounded-sm text-left w-full max-w-[380px] mb-6 text-[0.8rem] space-y-1 text-[#5a4860]">
              <div><strong className="text-[#2a0835]">Service:</strong> {formData.service}</div>
              <div><strong className="text-[#2a0835]">Slot:</strong> {formData.time}</div>
              <div><strong className="text-[#2a0835]">Location:</strong> NJ Jewellers, Rd 36, Jubilee Hills</div>
            </div>
            <button
              onClick={handleReset}
              className="px-8 py-2.5 bg-purple-royal text-white font-sans text-[0.68rem] tracking-[0.18em] uppercase rounded-sm border border-gold cursor-pointer hover:bg-gold hover:text-[#2a0835] transition-colors"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
