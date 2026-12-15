import { CheckCircle2, Loader2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { submitEnquiry } from '../../services/api';
import type { EnquiryResponse, EnquiryType } from '../../types';
import { Button } from '../common/Button';

interface EnquiryFormProps {
  enquiryType: EnquiryType;
  referenceTitle?: string;
  referenceSlug?: string;
  submitLabel?: string;
  heading?: string;
  subtitle?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+\d\s()-]{8,16}$/;

export function EnquiryForm({
  enquiryType,
  referenceTitle,
  referenceSlug,
  submitLabel = 'Submit Enquiry',
  heading = 'Send an Enquiry',
  subtitle = 'Guest enquiries are welcome — no account required. Our team coordinates availability directly with the host partner.',
}: EnquiryFormProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [organisationName, setOrganisationName] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [groupSize, setGroupSize] = useState('');
  const [ageGroup, setAgeGroup] = useState('');
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverError, setServerError] = useState('');
  const [receipt, setReceipt] = useState<EnquiryResponse | null>(null);

  const showOrgField =
    enquiryType === 'school-college' ||
    enquiryType === 'corporate-group' ||
    enquiryType === 'csr-project';

  const showDateFields =
    enquiryType !== 'general-contact' && enquiryType !== 'csr-project';

  const validate = () => {
    const next: Record<string, string> = {};
    if (!fullName.trim()) next.fullName = 'Please enter your full name.';
    if (!EMAIL_RE.test(email.trim())) next.email = 'Please enter a valid email address.';
    if (!PHONE_RE.test(phone.trim())) next.phone = 'Please enter a valid contact number.';
    if (showOrgField && !organisationName.trim()) {
      next.organisationName = 'Please enter your school, college, or organisation name.';
    }
    if (enquiryType === 'farm-stay' && !preferredDate) {
      next.preferredDate = 'Please select a preferred check-in date.';
    }
    if (!message.trim() || message.trim().length < 10) {
      next.message = 'Please share a brief note (at least 10 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === 'submitting' || status === 'success') return;
    if (!validate()) return;

    setStatus('submitting');
    setServerError('');

    try {
      const response = await submitEnquiry({
        enquiryType,
        referenceTitle,
        referenceSlug,
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        organisationName: organisationName.trim() || undefined,
        preferredDate: preferredDate || undefined,
        checkOutDate: checkOutDate || undefined,
        groupSize: groupSize.trim() || undefined,
        ageGroup: ageGroup.trim() || undefined,
        message: message.trim(),
      });
      setReceipt(response);
      setStatus('success');
    } catch (err) {
      setServerError(
        err instanceof Error ? err.message : 'Unable to send enquiry. Please try again.'
      );
      setStatus('error');
    }
  };

  if (status === 'success' && receipt) {
    return (
      <div className="form-status-box form-status-box--success" aria-live="polite">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem' }}>
          <CheckCircle2 size={22} color="var(--color-success)" aria-hidden="true" />
          <h3 className="heading-sm" style={{ color: 'var(--color-forest)' }}>
            Enquiry Received ({receipt.id})
          </h3>
        </div>
        <p style={{ margin: '0 0 1rem', fontSize: '0.95rem', lineHeight: 1.6 }}>
          {receipt.acknowledgement}
        </p>
        <p className="form-note">
          Next step: Operations review &rarr; Farm partner coordination &rarr; Quotation &amp; manual confirmation.
        </p>
      </div>
    );
  }

  return (
    <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
      <div>
        <h3 className="heading-md" style={{ fontSize: '1.55rem', marginBottom: '0.35rem' }}>
          {heading}
        </h3>
        <p className="form-note">{subtitle}</p>
      </div>

      {referenceTitle ? (
        <div
          style={{
            padding: '0.75rem 1rem',
            borderRadius: 'var(--radius-sm)',
            backgroundColor: 'var(--color-cream)',
            fontSize: '0.875rem',
            fontWeight: 600,
          }}
        >
          Regarding: {referenceTitle}
        </div>
      ) : null}

      <div className="form-grid-2">
        <div className="form-field">
          <label className="form-label" htmlFor={`name-${enquiryType}`}>
            Full Name *
          </label>
          <input
            id={`name-${enquiryType}`}
            name="fullName"
            type="text"
            autoComplete="name"
            className="form-input"
            placeholder="e.g. Meera Nair…"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />
          {errors.fullName ? <span className="form-error">{errors.fullName}</span> : null}
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor={`email-${enquiryType}`}>
            Email Address *
          </label>
          <input
            id={`email-${enquiryType}`}
            name="email"
            type="email"
            autoComplete="email"
            spellCheck={false}
            className="form-input"
            placeholder="you@domain.example…"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          {errors.email ? <span className="form-error">{errors.email}</span> : null}
        </div>
      </div>

      <div className={showOrgField ? 'form-grid-2' : 'form-field'}>
        <div className="form-field">
          <label className="form-label" htmlFor={`phone-${enquiryType}`}>
            Phone / WhatsApp *
          </label>
          <input
            id={`phone-${enquiryType}`}
            name="phone"
            type="tel"
            autoComplete="tel"
            className="form-input"
            placeholder="+91 98000 00000…"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
          {errors.phone ? <span className="form-error">{errors.phone}</span> : null}
        </div>

        {showOrgField ? (
          <div className="form-field">
            <label className="form-label" htmlFor={`org-${enquiryType}`}>
              {enquiryType === 'school-college'
                ? 'School / College Name *'
                : 'Organisation / Company *'}
            </label>
            <input
              id={`org-${enquiryType}`}
              name="organisationName"
              type="text"
              className="form-input"
              placeholder="Institution or company name…"
              value={organisationName}
              onChange={(e) => setOrganisationName(e.target.value)}
              required
            />
            {errors.organisationName ? (
              <span className="form-error">{errors.organisationName}</span>
            ) : null}
          </div>
        ) : (
          <div className="form-field">
            <label className="form-label" htmlFor={`group-${enquiryType}`}>
              Number of Visitors
            </label>
            <input
              id={`group-${enquiryType}`}
              name="groupSize"
              type="text"
              className="form-input"
              placeholder="e.g. 4 adults, 2 children…"
              value={groupSize}
              onChange={(e) => setGroupSize(e.target.value)}
            />
          </div>
        )}
      </div>

      {showDateFields ? (
        <div className="form-grid-2">
          <div className="form-field">
            <label className="form-label" htmlFor={`date-${enquiryType}`}>
              {enquiryType === 'farm-stay' ? 'Preferred Check-in Date *' : 'Preferred Date'}
            </label>
            <input
              id={`date-${enquiryType}`}
              name="preferredDate"
              type="date"
              className="form-input"
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
            />
            {errors.preferredDate ? (
              <span className="form-error">{errors.preferredDate}</span>
            ) : null}
          </div>

          {enquiryType === 'farm-stay' ? (
            <div className="form-field">
              <label className="form-label" htmlFor={`checkout-${enquiryType}`}>
                Preferred Check-out Date
              </label>
              <input
                id={`checkout-${enquiryType}`}
                name="checkOutDate"
                type="date"
                className="form-input"
                value={checkOutDate}
                onChange={(e) => setCheckOutDate(e.target.value)}
              />
            </div>
          ) : enquiryType === 'school-college' ? (
            <div className="form-field">
              <label className="form-label" htmlFor={`age-${enquiryType}`}>
                Student Age Group &amp; Count
              </label>
              <input
                id={`age-${enquiryType}`}
                name="ageGroup"
                type="text"
                className="form-input"
                placeholder="e.g. Grades 8–10, 35 students…"
                value={ageGroup}
                onChange={(e) => setAgeGroup(e.target.value)}
              />
            </div>
          ) : (
            <div className="form-field">
              <label className="form-label" htmlFor={`size-${enquiryType}`}>
                Group Size (if applicable)
              </label>
              <input
                id={`size-${enquiryType}`}
                name="groupSize"
                type="text"
                className="form-input"
                placeholder="e.g. 18 participants…"
                value={groupSize}
                onChange={(e) => setGroupSize(e.target.value)}
              />
            </div>
          )}
        </div>
      ) : null}

      <div className="form-field">
        <label className="form-label" htmlFor={`msg-${enquiryType}`}>
          Your Questions or Preferences *
        </label>
        <textarea
          id={`msg-${enquiryType}`}
          name="message"
          rows={4}
          className="form-textarea"
          placeholder="Share preferred focus areas, dietary notes, accessibility needs, or questions…"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />
        {errors.message ? <span className="form-error">{errors.message}</span> : null}
      </div>

      {status === 'error' ? (
        <div className="form-status-box form-status-box--error" role="alert">
          {serverError}
        </div>
      ) : null}

      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
        <Button type="submit" disabled={status === 'submitting'}>
          {status === 'submitting' ? (
            <>
              <Loader2 size={16} aria-hidden="true" />
              Sending…
            </>
          ) : (
            submitLabel
          )}
        </Button>
        <p className="form-note">Manual confirmation · No online payment required</p>
      </div>
    </form>
  );
}
