import { CheckCircle2, Loader2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { submitPartnerApplication } from '../../services/api';
import type { EnquiryResponse } from '../../types';
import { Button } from '../common/Button';

const OFFERING_OPTIONS = [
  'Guided Farm Visits',
  'Farm Stays',
  'Workshops & Learning',
  'School & College Field Days',
  'Corporate Retreats',
];

export function PartnerApplicationForm() {
  const [farmName, setFarmName] = useState('');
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
    if (!farmName.trim()) next.farmName = 'Please enter your farm or estate name.';
    if (!ownerName.trim()) next.ownerName = 'Please enter the primary host name.';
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
        farmName: farmName.trim(),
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

  return (
    <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid-2">
        <div className="form-field">
          <label className="form-label" htmlFor="partner-farm-name">
            Farm / Estate Name *
          </label>
          <input
            id="partner-farm-name"
            type="text"
            className="form-input"
            placeholder="e.g. Banyan Ridge Organic Farmâ€¦"
            value={farmName}
            onChange={(e) => setFarmName(e.target.value)}
            required
          />
          {errors.farmName ? <span className="form-error">{errors.farmName}</span> : null}
        </div>
        <div className="form-field">
          <label className="form-label" htmlFor="partner-owner-name">
            Primary Host / Owner Name *
          </label>
          <input
            id="partner-owner-name"
            type="text"
            className="form-input"
            placeholder="Your full nameâ€¦"
            value={ownerName}
            onChange={(e) => setOwnerName(e.target.value)}
            required
          />
          {errors.ownerName ? <span className="form-error">{errors.ownerName}</span> : null}
        </div>
      </div>

      <div className="form-grid-2">
        <div className="form-field">
          <label className="form-label" htmlFor="partner-email">
            Email Address *
          </label>
          <input
            id="partner-email"
            type="email"
            spellCheck={false}
            className="form-input"
            placeholder="host@farm.exampleâ€¦"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          {errors.email ? <span className="form-error">{errors.email}</span> : null}
        </div>
        <div className="form-field">
          <label className="form-label" htmlFor="partner-phone">
            Phone / WhatsApp *
          </label>
          <input
            id="partner-phone"
            type="tel"
            className="form-input"
            placeholder="+91 98000 00000â€¦"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
          {errors.phone ? <span className="form-error">{errors.phone}</span> : null}
        </div>
      </div>

      <div className="form-grid-2">
        <div className="form-field">
          <label className="form-label" htmlFor="partner-district">
            District *
          </label>
          <input
            id="partner-district"
            type="text"
            className="form-input"
            placeholder="e.g. Wayanadâ€¦"
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            required
          />
          {errors.district ? <span className="form-error">{errors.district}</span> : null}
        </div>
        <div className="form-field">
          <label className="form-label" htmlFor="partner-state">
            State *
          </label>
          <input
            id="partner-state"
            type="text"
            className="form-input"
            placeholder="e.g. Keralaâ€¦"
            value={stateName}
            onChange={(e) => setStateName(e.target.value)}
            required
          />
          {errors.state ? <span className="form-error">{errors.state}</span> : null}
        </div>
      </div>

      <div className="form-grid-2">
        <div className="form-field">
          <label className="form-label" htmlFor="partner-type">
            Primary Farm Type
          </label>
          <input
            id="partner-type"
            type="text"
            className="form-input"
            placeholder="e.g. Orchard, Agroforestry, Dairyâ€¦"
            value={farmType}
            onChange={(e) => setFarmType(e.target.value)}
          />
        </div>
        <div className="form-field">
          <label className="form-label" htmlFor="partner-acreage">
            Approximate Acreage
          </label>
          <input
            id="partner-acreage"
            type="text"
            className="form-input"
            placeholder="e.g. 12 acresâ€¦"
            value={acreage}
            onChange={(e) => setAcreage(e.target.value)}
          />
        </div>
      </div>

      <div className="form-field">
        <span className="form-label">Experiences You Wish to Host</span>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginTop: '0.25rem' }}>
          {OFFERING_OPTIONS.map((item) => {
            const active = offerings.includes(item);
            return (
              <label
                key={item}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  padding: '0.5rem 0.9rem',
                  borderRadius: 'var(--radius-pill)',
                  border: `1px solid ${active ? 'var(--color-forest)' : 'var(--color-border-strong)'}`,
                  backgroundColor: active ? 'var(--color-sage)' : 'var(--color-surface)',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                <input
                  type="checkbox"
                  checked={active}
                  onChange={() => toggleOffering(item)}
                  style={{ accentColor: 'var(--color-forest)' }}
                />
                {item}
              </label>
            );
          })}
        </div>
      </div>

      <div className="form-field">
        <label className="form-label" htmlFor="partner-desc">
          Tell Us About Your Land &amp; Practices *
        </label>
        <textarea
          id="partner-desc"
          rows={4}
          className="form-textarea"
          placeholder="Describe your crops, ecological practices, visitor facilities, and best seasonsâ€¦"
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

      <Button type="submit" disabled={status === 'submitting'}>
        {status === 'submitting' ? (
          <>
            <Loader2 size={16} aria-hidden="true" />
            Submittingâ€¦
          </>
        ) : (
          'Submit Partner Application'
        )}
      </Button>
    </form>
  );
}
