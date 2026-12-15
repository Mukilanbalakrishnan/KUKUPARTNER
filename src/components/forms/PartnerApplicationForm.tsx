import { CheckCircle2, ChevronRight, Loader2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { submitPartnerApplication } from '../../services/api';
import type { EnquiryResponse } from '../../types';

const OFFERING_OPTIONS = [
  'Guided Farm Visits',
  'Farm Stays',
  'Workshops & Learning',
  'School & College Field Days',
  'Corporate Retreats',
];

export function PartnerApplicationForm() {
  const [ownerName, setOwnerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [district, setDistrict] = useState('');
  const [stateName, setStateName] = useState('');
  const [farmType, setFarmType] = useState('');
  const [acreage, setAcreage] = useState('');
  const [offerings, setOfferings] = useState<string[]>(['Guided Farm Visits']);
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [receipt, setReceipt] = useState<EnquiryResponse | null>(null);

  const toggleOffering = (item: string) => {
    setOfferings((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (!ownerName.trim()) next.ownerName = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!/^[+\d\s()-]{8,16}$/.test(phone.trim())) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!district.trim()) next.district = 'Please enter your district.';
    if (!stateName.trim()) next.stateName = 'Please enter your state.';
    if (!description.trim() || description.trim().length < 20) {
      next.description = 'Please describe your farming practices (at least 20 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === 'submitting' || status === 'success') return;
    if (!validate()) return;

    setStatus('submitting');
    try {
      const res = await submitPartnerApplication({
        farmName: ownerName.trim(),
        ownerName: ownerName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        district: district.trim(),
        state: stateName.trim(),
        farmType: farmType.trim() || 'Mixed Ecological Farm',
        acreage: acreage.trim() || 'Not specified',
        offerings,
        description: description.trim(),
      });
      setReceipt(res);
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success' && receipt) {
    return (
      <div className="form-status-box form-status-box--success" aria-live="polite">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem' }}>
          <CheckCircle2 size={22} color="var(--color-success)" aria-hidden="true" />
          <h3 className="heading-sm" style={{ color: 'var(--color-forest)' }}>
            Partner Application Received ({receipt.id})
          </h3>
        </div>
        <p style={{ margin: 0, fontSize: '0.95rem', lineHeight: 1.6 }}>{receipt.acknowledgement}</p>
      </div>
    );
  }

  const inputClasses =
    'h-[44px] w-full rounded-[8px] border border-[#D8D6CB] bg-[#FBFAF5] px-3.5 text-[14px] text-[#1D2A22] placeholder:text-[#8E958A] outline-none transition-colors focus:border-[#1B4A23] focus:bg-white focus:ring-2 focus:ring-[#1B4A23]/12';
  const labelClasses = 'mb-1.5 block text-[14px] font-semibold leading-tight text-[#1E2E24]';

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit} noValidate>
      {/* Row 1: Full Name | Email Address */}
      <div className="grid grid-cols-1 gap-x-6 gap-y-4 md:grid-cols-2">
        <div>
          <label className={labelClasses} htmlFor="partner-owner-name">
            Full Name <span className="text-[#4B6B2B]">*</span>
          </label>
          <input
            id="partner-owner-name"
            type="text"
            className={inputClasses}
            placeholder="e.g. Ajith Kumar"
            value={ownerName}
            onChange={(e) => setOwnerName(e.target.value)}
            required
          />
          {errors.ownerName ? <span className="form-error">{errors.ownerName}</span> : null}
        </div>
        <div>
          <label className={labelClasses} htmlFor="partner-email">
            Email Address <span className="text-[#4B6B2B]">*</span>
          </label>
          <input
            id="partner-email"
            type="email"
            spellCheck={false}
            className={inputClasses}
            placeholder="host@farm.example"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          {errors.email ? <span className="form-error">{errors.email}</span> : null}
        </div>
      </div>

      {/* Row 2: Phone / WhatsApp | District */}
      <div className="grid grid-cols-1 gap-x-6 gap-y-4 md:grid-cols-2">
        <div>
          <label className={labelClasses} htmlFor="partner-phone">
            Phone / WhatsApp <span className="text-[#4B6B2B]">*</span>
          </label>
          <input
            id="partner-phone"
            type="tel"
            className={inputClasses}
            placeholder="+91 98000 00000"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
          {errors.phone ? <span className="form-error">{errors.phone}</span> : null}
        </div>
        <div>
          <label className={labelClasses} htmlFor="partner-district">
            District <span className="text-[#4B6B2B]">*</span>
          </label>
          <input
            id="partner-district"
            type="text"
            className={inputClasses}
            placeholder="e.g. Wayanad"
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            required
          />
          {errors.district ? <span className="form-error">{errors.district}</span> : null}
        </div>
      </div>

      {/* Row 3: State | Primary Farm Type */}
      <div className="grid grid-cols-1 gap-x-6 gap-y-4 md:grid-cols-2">
        <div>
          <label className={labelClasses} htmlFor="partner-state">
            State <span className="text-[#4B6B2B]">*</span>
          </label>
          <input
            id="partner-state"
            type="text"
            className={inputClasses}
            placeholder="e.g. Kerala"
            value={stateName}
            onChange={(e) => setStateName(e.target.value)}
            required
          />
          {errors.stateName ? <span className="form-error">{errors.stateName}</span> : null}
        </div>
        <div>
          <label className={labelClasses} htmlFor="partner-type">
            Primary Farm Type
          </label>
          <input
            id="partner-type"
            type="text"
            className={inputClasses}
            placeholder="e.g. Orchard, Agroforestry, Dairy"
            value={farmType}
            onChange={(e) => setFarmType(e.target.value)}
          />
        </div>
      </div>

      {/* Row 4: Approximate Acreage | Experiences You Wish to Host */}
      <div className="grid grid-cols-1 items-start gap-x-6 gap-y-4 md:grid-cols-2">
        <div>
          <label className={labelClasses} htmlFor="partner-acreage">
            Approximate Acreage
          </label>
          <input
            id="partner-acreage"
            type="text"
            className={inputClasses}
            placeholder="e.g. 12 acres"
            value={acreage}
            onChange={(e) => setAcreage(e.target.value)}
          />
        </div>
        <div>
          <span className={labelClasses}>Experiences You Wish to Host</span>
          <div className="flex flex-wrap gap-2 pt-0.5">
            {OFFERING_OPTIONS.map((item) => {
              const active = offerings.includes(item);
              return (
                <label
                  key={item}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-[7px] border px-2.5 py-1.5 text-[12px] font-semibold leading-none transition-colors ${
                    active
                      ? 'border-[#B9CFA0] bg-[#E5F0D2] text-[#153C1B]'
                      : 'border-[#DCDAD0] bg-[#FBFAF5] text-[#2F3E33] hover:border-[#B8C6A7]'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={active}
                    onChange={() => toggleOffering(item)}
                    className="h-3.5 w-3.5 rounded accent-[#104416]"
                  />
                  {item}
                </label>
              );
            })}
          </div>
        </div>
      </div>

      {/* Row 5: Tell Us About Your Land & Practices */}
      <div>
        <label className={labelClasses} htmlFor="partner-desc">
          Tell Us About Your Land &amp; Practices <span className="text-[#4B6B2B]">*</span>
        </label>
        <textarea
          id="partner-desc"
          rows={4}
          className="h-[108px] w-full resize-y rounded-[8px] border border-[#D8D6CB] bg-[#FBFAF5] px-3.5 py-2.5 text-[14px] leading-[1.55] text-[#1D2A22] placeholder:text-[#8E958A] outline-none transition-colors focus:border-[#1B4A23] focus:bg-white focus:ring-2 focus:ring-[#1B4A23]/12"
          placeholder="Describe your crops, ecological practices, visitor facilities, and best seasons…"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        {errors.description ? <span className="form-error">{errors.description}</span> : null}
      </div>

      {status === 'error' ? (
        <div className="form-status-box form-status-box--error" role="alert">
          Unable to submit application right now. Please try again.
        </div>
      ) : null}

      <div className="pt-1">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#104416] px-7 text-[13.5px] font-semibold uppercase tracking-[0.06em] !text-white transition-colors hover:bg-[#0B3310] hover:!text-white focus-visible:!text-white active:!text-white disabled:cursor-not-allowed disabled:opacity-65 md:w-[66%]"
        >
          {status === 'submitting' ? (
            <>
              <Loader2 size={16} className="animate-spin" aria-hidden="true" />
              Submitting…
            </>
          ) : (
            <>
              Submit Partner Application
              <ChevronRight size={17} strokeWidth={2.2} aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
