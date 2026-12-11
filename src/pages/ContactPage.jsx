import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { PageHead } from '../components/PageHead';
import { Seo } from '../components/Seo';
import { site } from '../data/site';

const TOPICS = [
  'Order status',
  'Product question',
  'Returns or damage',
  'Wholesale or quote',
  'Something else',
];

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Please tell us your name.';
  if (!values.email.trim()) errors.email = 'An email address is required.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
    errors.email = 'That email address doesn’t look right.';
  if (!values.topic) errors.topic = 'Choose a topic so the message reaches the right desk.';
  if (values.message.trim().length < 10)
    errors.message = 'Please add a little more detail (at least 10 characters).';
  return errors;
}

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const product = searchParams.get('product') ?? '';
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const values = {
      name: String(data.get('name') ?? ''),
      email: String(data.get('email') ?? ''),
      topic: String(data.get('topic') ?? ''),
      message: String(data.get('message') ?? ''),
    };

    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      document.getElementById(Object.keys(nextErrors)[0])?.focus();
      return;
    }

    setStatus('submitting');
    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(data).toString(),
      });
      if (!response.ok) throw new Error(`Request failed: ${response.status}`);
      setStatus('success');
      form.reset();
    } catch {
      setStatus('error');
    }
  }

  return (
    <>
      <Seo
        title="Contact"
        description={`Questions about an order, a product, or a quote? Reach the ${site.name} supply desk Monday through Saturday.`}
        path="/contact"
      />

      <PageHead
        index="§ 08 · Contact"
        title="Talk to the supply desk."
        lede="Order questions, product details, returns, or a quote for a clinic: one form reaches the people who pack the boxes."
      />

      <div className="shell contact">
        <div className="contact__form-col">
          {status === 'success' ? (
            <div className="form-success" role="status">
              <Icon name="check" size={28} className="form-success__icon" />
              <h2>Message received.</h2>
              <p>
                The supply desk will reply within one business day. For anything urgent,
                call <a href={site.phoneHref}>{site.phone}</a>.
              </p>
              <button type="button" className="btn btn--ghost" onClick={() => setStatus('idle')}>
                Send another message
              </button>
            </div>
          ) : (
            <form
              name="contact"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              className="contact-form"
              onSubmit={handleSubmit}
              noValidate
            >
              <input type="hidden" name="form-name" value="contact" />
              <p className="hidden-honeypot">
                <label>
                  Don’t fill this out if you’re human: <input name="bot-field" />
                </label>
              </p>
              {product && <input type="hidden" name="product" value={product} />}

              {product && (
                <p className="contact-form__context mono">
                  About: {product}
                </p>
              )}

              <div className="field">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Jordan Reyes"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                />
                {errors.name && (
                  <p className="field__error" id="name-error">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="field">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@clinic.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
                {errors.email && (
                  <p className="field__error" id="email-error">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="field">
                <label htmlFor="topic">Topic</label>
                <div className="select-wrap">
                  <select
                    id="topic"
                    name="topic"
                    defaultValue=""
                    aria-invalid={Boolean(errors.topic)}
                    aria-describedby={errors.topic ? 'topic-error' : undefined}
                  >
                    <option value="" disabled>
                      Choose a topic…
                    </option>
                    {TOPICS.map((topic) => (
                      <option key={topic} value={topic}>
                        {topic}
                      </option>
                    ))}
                  </select>
                  <Icon name="chevron-down" size={16} />
                </div>
                {errors.topic && (
                  <p className="field__error" id="topic-error">
                    {errors.topic}
                  </p>
                )}
              </div>

              <div className="field">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="What do you need, how many, and by when?"
                  defaultValue={product ? `Hi, I’d like a quote for “${product}”. ` : ''}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                />
                {errors.message && (
                  <p className="field__error" id="message-error">
                    {errors.message}
                  </p>
                )}
              </div>

              {status === 'error' && (
                <div className="form-error" role="alert">
                  <Icon name="alert" size={18} />
                  <p>
                    The message could not be sent from this environment. Email us directly
                    at <a href={`mailto:${site.email}`}>{site.email}</a> or call{' '}
                    <a href={site.phoneHref}>{site.phone}</a>.
                  </p>
                </div>
              )}

              <button type="submit" className="btn btn--primary" disabled={status === 'submitting'}>
                {status === 'submitting' ? 'Sending…' : 'Send message'}
                {status !== 'submitting' && <Icon name="arrow-right" size={18} />}
              </button>
            </form>
          )}
        </div>

        <aside className="contact__aside" aria-label="Supply desk details">
          <h2 className="mono-label">Supply desk</h2>
          <ul className="contact-list">
            <li>
              <Icon name="pin" size={18} />
              <span>
                {site.address.line1}
                <br />
                {site.address.city}, {site.address.region} {site.address.postalCode}
              </span>
            </li>
            <li>
              <Icon name="phone" size={18} />
              <a href={site.phoneHref}>{site.phone}</a>
            </li>
            <li>
              <Icon name="mail" size={18} />
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li>
              <Icon name="clock" size={18} />
              <span>{site.hours}</span>
            </li>
          </ul>
          <p className="contact__note">
            Messages are answered within one business day. Include an order number if you
            have one.
          </p>
        </aside>
      </div>
    </>
  );
}

export default ContactPage;
