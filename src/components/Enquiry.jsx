import { useEffect, useRef, useState } from 'react';
import { business, enquiryEndpoint, enquiryTopics } from '../data/site.js';
import { validateEnquiry } from '../lib/validate.js';
import { PhoneIcon, MailIcon, ClockIcon, PinIcon } from './Icons.jsx';

const EMPTY = { name: '', phone: '', email: '', topic: enquiryTopics[0], message: '' };
const ORDER = ['name', 'phone', 'email', 'message'];

export default function Enquiry({ prefill }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | demo | sent | error
  const [submitted, setSubmitted] = useState(null);
  const statusRef = useRef(null);

  // Apply a prefill from a CTA elsewhere on the page.
  useEffect(() => {
    if (!prefill) return;
    setValues((v) => ({
      ...v,
      topic: enquiryTopics.includes(prefill.topic) ? prefill.topic : v.topic,
      message: prefill.message && !v.message.trim() ? prefill.message : v.message,
    }));
    setStatus('idle');
  }, [prefill]);

  const update = (field) => (e) => {
    const next = { ...values, [field]: e.target.value };
    setValues(next);
    // Re-validate a field live once it has been touched, so errors clear as soon as they're fixed.
    if (touched[field] || errors[field]) {
      const all = validateEnquiry(next);
      setErrors((prev) => ({ ...prev, [field]: all[field] }));
    }
  };

  const blur = (field) => () => {
    setTouched((t) => ({ ...t, [field]: true }));
    const all = validateEnquiry(values);
    setErrors((prev) => ({ ...prev, [field]: all[field] }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const found = validateEnquiry(values);
    setErrors(found);
    setTouched({ name: true, phone: true, email: true, message: true });
    const firstBad = ORDER.find((f) => found[f]);
    if (firstBad) {
      // Inputs are preserved; move focus to the first problem.
      document.getElementById(`enq-${firstBad}`)?.focus();
      return;
    }

    const payload = {
      name: values.name.trim(),
      phone: values.phone.trim(),
      email: values.email.trim(),
      topic: values.topic,
      message: values.message.trim(),
    };

    if (!enquiryEndpoint) {
      setSubmitted(payload);
      setStatus('demo');
      requestAnimationFrame(() => statusRef.current?.focus());
      return;
    }

    try {
      setStatus('sending');
      // Hidden spam-trap field: people never see it, bots fill it in.
      const trap = e.currentTarget.elements.website?.value || '';
      // Google Apps Script cannot answer the browser's CORS "preflight"
      // check, so it gets a plain-text body (no preflight needed) and
      // replies { ok: true } in the body. Other services get normal JSON.
      const isGoogle = enquiryEndpoint.includes('script.google.com');
      const res = await fetch(enquiryEndpoint, {
        method: 'POST',
        headers: isGoogle
          ? { 'Content-Type': 'text/plain;charset=utf-8' }
          : { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(isGoogle ? { ...payload, website: trap } : payload),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      if (isGoogle) {
        const data = await res.json();
        if (!data.ok) throw new Error(data.error || 'Not saved');
      }
      setSubmitted(payload);
      setStatus('sent');
      setValues(EMPTY);
      setTouched({});
    } catch {
      setStatus('error');
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  };

  const errorCount = Object.values(errors).filter(Boolean).length;

  const mailto = submitted
    ? `mailto:${business.email}?subject=${encodeURIComponent(`Enquiry: ${submitted.topic}`)}&body=${encodeURIComponent(
        `${submitted.message}\n\nName: ${submitted.name}\nPhone: ${submitted.phone}\nEmail: ${submitted.email}`
      )}`
    : null;

  const field = (id, label, input, hint) => (
    <div className={`field${errors[id] ? ' has-error' : ''}`}>
      <label htmlFor={`enq-${id}`}>
        {label} <span className="req" aria-hidden="true">*</span>
      </label>
      {input}
      {hint && <p id={`enq-${id}-hint`} className="hint">{hint}</p>}
      <p id={`enq-${id}-error`} className="error" aria-live="polite">
        {errors[id] || ''}
      </p>
    </div>
  );

  const aria = (id, hint) => ({
    id: `enq-${id}`,
    name: id,
    'aria-invalid': errors[id] ? 'true' : 'false',
    'aria-describedby': [hint && `enq-${id}-hint`, `enq-${id}-error`].filter(Boolean).join(' '),
    'aria-required': 'true',
    value: values[id],
    onChange: update(id),
    onBlur: blur(id),
  });

  return (
    <section id="contact" className="section enquiry" aria-labelledby="enquiry-title">
      <div className="container" id="enquiry">
        <h2 id="enquiry-title" className="section-title gradient-text">Let’s Connect!</h2>
        <p className="section-lead">
          We’re here to help, whether you have a question about our products, need help with an order, or want to
          know more about gifts and bulk options. Send us a message, or reach us by phone or email.
        </p>

        <div className="enquiry-grid">
          <aside className="contact-info" aria-label="Contact details">
            <ul>
              <li><PhoneIcon /><a href={business.phoneHref}>{business.phoneDisplay}</a></li>
              <li><MailIcon /><a href={`mailto:${business.email}`}>{business.email}</a></li>
              <li><ClockIcon /><span><strong>Our support team is available:</strong><br />{business.hours}</span></li>
              <li><PinIcon /><span><strong>Address:</strong><br />{business.address}</span></li>
            </ul>
            <p className="contact-note">
              Got feedback, suggestions, or a special request? Write to us. We’ll get back to you soon!
            </p>
          </aside>

          <form className="enquiry-form" noValidate onSubmit={onSubmit} aria-labelledby="enquiry-form-title">
            <h3 id="enquiry-form-title" className="small-title gradient-text">Enquiry / Order Form</h3>
            {!enquiryEndpoint && (
              <p className="demo-banner" role="note">
                <strong>Demo form:</strong> no submission service is connected yet, so messages sent here are
                <strong> not delivered</strong>. To reach us now, call {business.phoneDisplay} or email {business.email}.
              </p>
            )}

            {errorCount > 0 && (
              <div className="error-summary" role="alert">
                Please fix {errorCount === 1 ? 'the highlighted field' : `the ${errorCount} highlighted fields`} below.
              </div>
            )}

            <p className="required-note"><span className="req" aria-hidden="true">*</span> Required field</p>

            {field('name', 'Name', <input type="text" autoComplete="name" {...aria('name')} />)}
            <div className="field-row">
              {field('phone', 'Contact Number', <input type="tel" inputMode="tel" autoComplete="tel" placeholder="e.g. 98765 43210" {...aria('phone')} />)}
              {field('email', 'Email', <input type="email" autoComplete="email" placeholder="name@example.com" {...aria('email')} />)}
            </div>

            <div className="field">
              <label htmlFor="enq-topic">Enquiry For</label>
              <select id="enq-topic" name="topic" value={values.topic} onChange={update('topic')}>
                {enquiryTopics.map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>

            {field(
              'message',
              'Message / Order Details',
              <textarea rows="5" {...aria('message', true)} />,
              'Include products, quantities, occasion and preferred delivery or pickup date.'
            )}

            {/* Spam trap: hidden from people and screen readers, filled in only by bots. */}
            <div className="hp-field" aria-hidden="true">
              <label htmlFor="enq-website">Leave this empty</label>
              <input type="text" id="enq-website" name="website" tabIndex={-1} autoComplete="off" />
            </div>

            <button type="submit" className="btn btn-primary btn-block" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : enquiryEndpoint ? 'Send Message' : 'Send Message (demo)'}
            </button>

            <div ref={statusRef} tabIndex={-1} className="form-status" aria-live="polite">
              {status === 'demo' && (
                <div className="status-box status-demo">
                  <strong>Demo only: your message was not sent.</strong>
                  <p>
                    Your details passed validation, but this site isn’t connected to an email or order service yet.
                    Please contact Manoj Sweets directly:
                  </p>
                  <ul>
                    <li><a href={mailto}>Email this enquiry</a> (opens your email app with the details filled in)</li>
                    <li><a href={business.phoneHref}>Call {business.phoneDisplay}</a></li>
                    <li><a href={business.whatsappHref} target="_blank" rel="noopener noreferrer">Message on WhatsApp</a></li>
                  </ul>
                </div>
              )}
              {status === 'sent' && (
                <div className="status-box status-ok">
                  <strong>Thank you{submitted ? `, ${submitted.name}` : ''}!</strong> Your enquiry has been sent. We
                  usually reply within 24–48 hours.
                </div>
              )}
              {status === 'error' && (
                <div className="status-box status-error" role="alert">
                  <strong>Sorry, your message couldn’t be sent.</strong> Please try again, or call {business.phoneDisplay}.
                  Your details are still in the form.
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
