import { Mail, Send } from 'lucide-react';
import { type FormEvent, useState } from 'react';

interface FooterNewsletterProps {
  onSubscribe?: (email: string) => Promise<void> | void;
}

export function FooterNewsletter({ onSubscribe }: FooterNewsletterProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error' | 'unconfigured'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }

    if (!onSubscribe) {
      setStatus('unconfigured');
      setFeedback('Newsletter API is not connected yet — reach out via Contact Us for updates.');
      return;
    }

    try {
      setStatus('loading');
      setFeedback('');
      await onSubscribe(trimmed);
      setStatus('success');
      setFeedback('Subscribed! Thank you for joining.');
      setEmail('');
    } catch {
      setStatus('error');
      setFeedback('Unable to subscribe right now. Please try again.');
    }
  };

  return (
    <div className="footer-newsletter-wrap">
      <div className="footer-newsletter">
        <div className="footer-newsletter-info">
          <div className="footer-newsletter-icon" aria-hidden="true">
            <Mail size={20} strokeWidth={1.9} />
          </div>
          <div>
            <h4 className="footer-newsletter-title">Subscribe to our Newsletter</h4>
            <p className="footer-newsletter-desc">Get the latest updates and agri tips.</p>
          </div>
        </div>

        <form className="footer-newsletter-form" onSubmit={handleSubmit} noValidate>
          <div className="footer-newsletter-input-wrapper">
            <input
              type="email"
              name="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status !== 'idle') {
                  setStatus('idle');
                  setFeedback('');
                }
              }}
              placeholder="Enter your email"
              aria-label="Newsletter email address"
              required
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              aria-label="Subscribe to newsletter"
            >
              <Send size={16} strokeWidth={2.1} aria-hidden="true" />
            </button>
          </div>
        </form>
      </div>

      {feedback && (
        <p
          className={`footer-newsletter-feedback ${
            status === 'error' ? 'is-error' : status === 'success' ? 'is-success' : 'is-info'
          }`}
          role="status"
        >
          {feedback}
        </p>
      )}
    </div>
  );
}
