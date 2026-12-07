import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Users,
} from 'lucide-react';
import { OUTLETS } from '../data/oskData';

type InquiryType = 'table' | 'bulk';

interface BookingReceipt {
  refCode: string;
  confirmedAt: string;
  type: InquiryType;
  outletName: string;
  outletAddress: string;
  mapsUrl: string;
  date: string;
  timeSlot: string;
  guests: string;
  name: string;
  email: string;
  phone: string;
  notes: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  date?: string;
  notes?: string;
}

const UZAN_SLOTS = [
  '12:30 PM',
  '1:30 PM',
  '3:00 PM',
  '5:30 PM',
  '7:00 PM',
  '8:15 PM',
  '9:15 PM',
];

const ZOO_SLOTS = [
  '12:30 PM',
  '1:30 PM',
  '3:00 PM',
  '5:30 PM',
  '7:00 PM',
  '8:30 PM',
  '10:00 PM (Sun–Mon)',
  '10:45 PM (Sun–Mon)',
];

function getTodayIso(): string {
  const now = new Date();
  const offsetMs = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offsetMs).toISOString().slice(0, 10);
}

export function ContactPage() {
  const todayIso = getTodayIso();
  const [inquiryType, setInquiryType] = useState<InquiryType>('table');
  const [outletId, setOutletId] = useState<'uzan-bazar' | 'zoo-road'>('uzan-bazar');
  const [date, setDate] = useState(todayIso);
  const [timeSlot, setTimeSlot] = useState('7:00 PM');
  const [guests, setGuests] = useState('2 Guests');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);

  const selectedOutlet = OUTLETS.find((o) => o.id === outletId) ?? OUTLETS[0];
  const slots = outletId === 'zoo-road' ? ZOO_SLOTS : UZAN_SLOTS;

  const clearFieldError = (field: keyof FormErrors) => {
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleOutletSwitch = (id: 'uzan-bazar' | 'zoo-road') => {
    setOutletId(id);
    const nextSlots = id === 'zoo-road' ? ZOO_SLOTS : UZAN_SLOTS;
    if (!nextSlots.includes(timeSlot)) {
      setTimeSlot('7:00 PM');
    }
  };

  const handleInquirySwitch = (type: InquiryType) => {
    setInquiryType(type);
    setGuests(type === 'table' ? '2 Guests' : '20–30 Burger Boxes');
    clearFieldError('notes');
  };

  const validateForm = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const digitsOnly = phone.replace(/[\s\-()+]/g, '').replace(/^91(?=\d{10}$)/, '');

    if (!cleanName) {
      nextErrors.name = 'Full name is required.';
    } else if (cleanName.length < 2) {
      nextErrors.name = 'Please enter at least 2 characters for your name.';
    } else if (!/^[A-Za-z][A-Za-z\s.'-]*$/.test(cleanName)) {
      nextErrors.name = 'Name should only contain letters and standard punctuation.';
    }

    if (!cleanEmail) {
      nextErrors.email = 'Email address is required for booking confirmation.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail)) {
      nextErrors.email = 'Please enter a valid email address (e.g. name@example.com).';
    }

    if (!digitsOnly) {
      nextErrors.phone = 'Mobile number is required.';
    } else if (!/^[6-9]\d{9}$/.test(digitsOnly)) {
      nextErrors.phone = 'Enter a valid 10-digit Indian mobile number starting with 6–9.';
    }

    if (!date) {
      nextErrors.date = 'Please choose a reservation date.';
    } else if (date < todayIso) {
      nextErrors.date = 'Reservation date cannot be in the past.';
    }

    if (inquiryType === 'bulk' && notes.trim().length < 10) {
      nextErrors.notes = 'For party orders, please mention your preferred burgers and delivery area (min 10 chars).';
    }

    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const cleanPhone = phone.replace(/[\s\-()+]/g, '').replace(/^91(?=\d{10}$)/, '');
    const prefix = inquiryType === 'table' ? 'TBL' : 'PTY';
    const refCode = `${prefix}-${Math.floor(1000 + Math.random() * 9000)}`;
    const confirmedAt = new Date().toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
    });

    setReceipt({
      refCode,
      confirmedAt,
      type: inquiryType,
      outletName: selectedOutlet.name,
      outletAddress: selectedOutlet.address,
      mapsUrl: selectedOutlet.mapsUrl,
      date,
      timeSlot,
      guests,
      name: name.trim(),
      email: email.trim(),
      phone: `+91 ${cleanPhone}`,
      notes: notes.trim(),
    });
  };

  const errorCount = Object.keys(errors).length;

  return (
    <div className="pt-24 pb-20 sm:pt-28 bg-[#FAF7F0]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C8321B]">
            Guwahati Dine-In &amp; Group Orders
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold uppercase tracking-tight text-[#161210] sm:text-6xl text-balance">
            Reserve A Table Or Visit Us
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#574E46]">
            Pull up a seat at Uzan Bazar near Dighalipukhuri or Zoo Tiniali on Zoo Road. Hosting a
            college fest, studio lunch, or birthday? Switch to Bulk &amp; Party Order below.
          </p>
        </div>

        {/* Two-Column Split: Reservation Form Left, Guwahati Branch Cards Right */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive Booking Form with JavaScript Validation */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border-2 border-[#161210] bg-white p-6 sm:p-8">
              {receipt ? (
                <motion.div
                  role="status"
                  aria-live="polite"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="flex items-center gap-3 text-[#C8321B]">
                    <CheckCircle2 className="h-7 w-7 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider">
                        {receipt.type === 'table'
                          ? 'Live Confirmation · Table Reserved'
                          : 'Live Confirmation · Party Order Logged'}
                      </p>
                      <h2 className="font-display text-3xl font-bold text-[#161210]">
                        Reference #{receipt.refCode}
                      </h2>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#574E46]">
                    Thanks, <strong className="text-[#161210]">{receipt.name}</strong>. Your
                    request for <strong className="text-[#161210]">{receipt.outletName}</strong>{' '}
                    was confirmed at <span className="tabular-nums font-semibold text-[#161210]">{receipt.confirmedAt}</span>.
                    A copy is ready for <strong className="text-[#161210]">{receipt.email}</strong>.
                    Need quick changes? Call{' '}
                    <a href="tel:+918473809256" className="font-bold text-[#C8321B]">
                      +91 84738 09256
                    </a>
                    .
                  </p>

                  <dl className="mt-6 space-y-3 rounded-xl border border-[#E2D9CA] bg-[#FAF7F0] p-5 text-sm">
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#574E46]">Outlet</dt>
                      <dd className="text-right font-semibold text-[#161210]">
                        {receipt.outletName}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#574E46]">Date &amp; Time</dt>
                      <dd className="tabular-nums font-medium text-[#161210]">
                        {receipt.date} · {receipt.timeSlot}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#574E46]">
                        {receipt.type === 'table' ? 'Party Size' : 'Order Volume'}
                      </dt>
                      <dd className="font-medium text-[#161210]">{receipt.guests}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#574E46]">Phone</dt>
                      <dd className="tabular-nums font-medium text-[#161210]">{receipt.phone}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#574E46]">Email</dt>
                      <dd className="font-medium text-[#161210]">{receipt.email}</dd>
                    </div>
                    {receipt.notes && (
                      <div className="border-t border-[#E2D9CA] pt-3">
                        <dt className="text-xs text-[#574E46]">Notes</dt>
                        <dd className="mt-1 text-[#161210]">{receipt.notes}</dd>
                      </div>
                    )}
                  </dl>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setReceipt(null)}
                      className="rounded-lg bg-[#C8321B] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#A92713] transition-colors cursor-pointer"
                    >
                      Make Another Booking
                    </button>
                    <a
                      href={receipt.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[#161210] bg-[#FAF7F0] px-4 py-2.5 text-xs font-bold text-[#161210] hover:bg-[#161210] hover:text-white transition-colors"
                    >
                      <span>Open Outlet in Google Maps</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {/* Validation Summary Banner when errors exist */}
                  {errorCount > 0 && (
                    <div
                      role="alert"
                      aria-live="assertive"
                      className="flex items-start gap-2.5 rounded-xl border-2 border-[#C8321B] bg-[#C8321B]/5 p-4 text-xs text-[#C8321B]"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <div>
                        <p className="font-bold">
                          Please fix {errorCount} highlighted {errorCount === 1 ? 'field' : 'fields'} below before confirming.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Booking Mode Switcher */}
                  <div className="grid grid-cols-2 gap-1 rounded-xl border border-[#E2D9CA] bg-[#F2ECE1] p-1">
                    <button
                      type="button"
                      onClick={() => handleInquirySwitch('table')}
                      className={`rounded-lg py-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                        inquiryType === 'table'
                          ? 'bg-[#161210] text-white'
                          : 'text-[#574E46] hover:text-[#161210]'
                      }`}
                    >
                      Book a Table
                    </button>
                    <button
                      type="button"
                      onClick={() => handleInquirySwitch('bulk')}
                      className={`rounded-lg py-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                        inquiryType === 'bulk'
                          ? 'bg-[#161210] text-white'
                          : 'text-[#574E46] hover:text-[#161210]'
                      }`}
                    >
                      Bulk &amp; Party Order
                    </button>
                  </div>

                  {/* Outlet Selection */}
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-[#574E46]">
                      1. Choose Guwahati Outlet
                    </span>
                    <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {OUTLETS.map((outlet) => {
                        const selected = outlet.id === outletId;
                        return (
                          <button
                            key={outlet.id}
                            type="button"
                            onClick={() => handleOutletSwitch(outlet.id)}
                            className={`rounded-xl border-2 p-4 text-left transition-colors cursor-pointer ${
                              selected
                                ? 'border-[#C8321B] bg-[#F5B82E]/20'
                                : 'border-[#E2D9CA] bg-[#FAF7F0] hover:border-[#161210]'
                            }`}
                          >
                            <p className="text-sm font-bold text-[#161210]">
                              {outlet.shortName}
                            </p>
                            <p className="mt-0.5 text-xs text-[#574E46]">{outlet.neighborhood}</p>
                            <p className="mt-2 text-[11px] font-semibold tabular-nums text-[#C8321B]">
                              {outlet.hours}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Date, Time, Guests */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="booking-date"
                        className="flex items-center gap-1.5 text-xs font-semibold text-[#574E46]"
                      >
                        <Calendar className="h-3.5 w-3.5 text-[#C8321B]" aria-hidden="true" />
                        <span>Date</span>
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        min={todayIso}
                        value={date}
                        aria-invalid={Boolean(errors.date)}
                        aria-describedby={errors.date ? 'booking-date-error' : undefined}
                        onChange={(e) => {
                          setDate(e.target.value);
                          clearFieldError('date');
                        }}
                        className={`mt-1.5 w-full rounded-lg border bg-[#FAF7F0] px-3 py-2.5 text-sm tabular-nums text-[#161210] focus:outline-none ${
                          errors.date
                            ? 'border-[#C8321B] focus:border-[#C8321B]'
                            : 'border-[#E2D9CA] focus:border-[#C8321B]'
                        }`}
                      />
                      {errors.date && (
                        <p id="booking-date-error" className="mt-1 text-xs font-semibold text-[#C8321B]">
                          {errors.date}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-time"
                        className="flex items-center gap-1.5 text-xs font-semibold text-[#574E46]"
                      >
                        <Clock className="h-3.5 w-3.5 text-[#C8321B]" aria-hidden="true" />
                        <span>Time Slot</span>
                      </label>
                      <select
                        id="booking-time"
                        value={timeSlot}
                        onChange={(e) => setTimeSlot(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-[#E2D9CA] bg-[#FAF7F0] px-3 py-2.5 text-sm text-[#161210] focus:border-[#C8321B] focus:outline-none"
                      >
                        {slots.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-guests"
                        className="flex items-center gap-1.5 text-xs font-semibold text-[#574E46]"
                      >
                        <Users className="h-3.5 w-3.5 text-[#C8321B]" aria-hidden="true" />
                        <span>{inquiryType === 'table' ? 'Party Size' : 'Estimated Boxes'}</span>
                      </label>
                      <select
                        id="booking-guests"
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-[#E2D9CA] bg-[#FAF7F0] px-3 py-2.5 text-sm text-[#161210] focus:border-[#C8321B] focus:outline-none"
                      >
                        {inquiryType === 'table' ? (
                          <>
                            <option value="2 Guests">2 Guests</option>
                            <option value="4 Guests">4 Guests</option>
                            <option value="6 Guests">6 Guests</option>
                            <option value="8+ Guests">8+ Guests</option>
                          </>
                        ) : (
                          <>
                            <option value="15–20 Burger Boxes">15–20 Burger Boxes</option>
                            <option value="20–30 Burger Boxes">20–30 Burger Boxes</option>
                            <option value="30–50 Burger Boxes">30–50 Burger Boxes</option>
                            <option value="50+ Event Catering">50+ Event Catering</option>
                          </>
                        )}
                      </select>
                    </div>
                  </div>

                  {/* Contact Info */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="guest-name" className="block text-xs font-semibold text-[#574E46]">
                        Full Name *
                      </label>
                      <input
                        id="guest-name"
                        type="text"
                        value={name}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'guest-name-error' : undefined}
                        onChange={(e) => {
                          setName(e.target.value);
                          clearFieldError('name');
                        }}
                        placeholder="e.g. Gaurav Sharma"
                        className={`mt-1.5 w-full rounded-lg border bg-[#FAF7F0] px-3 py-2.5 text-sm text-[#161210] placeholder:text-[#574E46]/50 focus:outline-none ${
                          errors.name
                            ? 'border-[#C8321B] focus:border-[#C8321B]'
                            : 'border-[#E2D9CA] focus:border-[#C8321B]'
                        }`}
                      />
                      {errors.name && (
                        <p id="guest-name-error" className="mt-1 text-xs font-semibold text-[#C8321B]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="guest-phone"
                        className="block text-xs font-semibold text-[#574E46]"
                      >
                        Phone Number (+91) *
                      </label>
                      <input
                        id="guest-phone"
                        type="tel"
                        value={phone}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'guest-phone-error' : undefined}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          clearFieldError('phone');
                        }}
                        placeholder="84738 09256"
                        className={`mt-1.5 w-full rounded-lg border bg-[#FAF7F0] px-3 py-2.5 text-sm tabular-nums text-[#161210] placeholder:text-[#574E46]/50 focus:outline-none ${
                          errors.phone
                            ? 'border-[#C8321B] focus:border-[#C8321B]'
                            : 'border-[#E2D9CA] focus:border-[#C8321B]'
                        }`}
                      />
                      {errors.phone && (
                        <p id="guest-phone-error" className="mt-1 text-xs font-semibold text-[#C8321B]">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Email Field */}
                  <div>
                    <label
                      htmlFor="guest-email"
                      className="flex items-center gap-1.5 text-xs font-semibold text-[#574E46]"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#C8321B]" aria-hidden="true" />
                      <span>Email Address *</span>
                    </label>
                    <input
                      id="guest-email"
                      type="email"
                      value={email}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'guest-email-error' : undefined}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        clearFieldError('email');
                      }}
                      placeholder="gaurav@example.com"
                      className={`mt-1.5 w-full rounded-lg border bg-[#FAF7F0] px-3 py-2.5 text-sm text-[#161210] placeholder:text-[#574E46]/50 focus:outline-none ${
                        errors.email
                          ? 'border-[#C8321B] focus:border-[#C8321B]'
                          : 'border-[#E2D9CA] focus:border-[#C8321B]'
                      }`}
                    />
                    {errors.email && (
                      <p id="guest-email-error" className="mt-1 text-xs font-semibold text-[#C8321B]">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="guest-notes" className="block text-xs font-semibold text-[#574E46]">
                      {inquiryType === 'table'
                        ? 'Special Requests (Optional)'
                        : 'Preferred Menu Mix & Delivery Address *'}
                    </label>
                    <textarea
                      id="guest-notes"
                      rows={3}
                      value={notes}
                      aria-invalid={Boolean(errors.notes)}
                      aria-describedby={errors.notes ? 'guest-notes-error' : undefined}
                      onChange={(e) => {
                        setNotes(e.target.value);
                        clearFieldError('notes');
                      }}
                      placeholder={
                        inquiryType === 'table'
                          ? 'Window table, birthday setup, or veg dietary notes...'
                          : 'Mix of Oklahoma Smash, Spicy Frygers, Classic Veg & Iced Coffees...'
                      }
                      className={`mt-1.5 w-full rounded-lg border bg-[#FAF7F0] px-3 py-2.5 text-sm text-[#161210] placeholder:text-[#574E46]/50 focus:outline-none ${
                        errors.notes
                          ? 'border-[#C8321B] focus:border-[#C8321B]'
                          : 'border-[#E2D9CA] focus:border-[#C8321B]'
                      }`}
                    />
                    {errors.notes && (
                      <p id="guest-notes-error" className="mt-1 text-xs font-semibold text-[#C8321B]">
                        {errors.notes}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-lg bg-[#C8321B] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#A92713] active:scale-[0.99] transition-all cursor-pointer"
                  >
                    {inquiryType === 'table'
                      ? `Confirm Table at ${selectedOutlet.shortName}`
                      : `Submit Party Order Inquiry`}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Branch Cards */}
          <div className="space-y-6 lg:col-span-5">
            {OUTLETS.map((outlet) => (
              <div
                key={outlet.id}
                className="rounded-2xl border border-[#E2D9CA] bg-white p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C8321B]">
                    <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{outlet.neighborhood}</span>
                  </div>
                </div>

                <h2 className="mt-2 font-display text-3xl font-bold text-[#161210]">
                  {outlet.name}
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-[#574E46]">{outlet.address}</p>

                <div className="mt-4 space-y-1.5 border-t border-[#E2D9CA] pt-4 text-sm">
                  <p className="font-bold tabular-nums text-[#161210]">{outlet.hours}</p>
                  <p className="text-xs font-medium text-[#574E46]">{outlet.hoursNote}</p>
                  <p className="pt-1 text-xs text-[#574E46]">{outlet.seating}</p>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href={outlet.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#161210] px-4 py-2 text-xs font-bold text-white hover:bg-[#C8321B] transition-colors"
                  >
                    <span>Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href="tel:+918473809256"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2D9CA] bg-[#FAF7F0] px-4 py-2 text-xs font-bold tabular-nums text-[#161210] hover:border-[#161210] transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#C8321B]" aria-hidden="true" />
                    <span>{outlet.phone}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
