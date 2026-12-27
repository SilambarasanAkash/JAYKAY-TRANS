import { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import Button from './Button';
import { COMPANY_INFO } from '../data/company';
import {
  SERVICE_OPTIONS,
  submitEnquiryDemo,
  validateEnquiryForm,
} from '../services/enquiryApi';

const INITIAL_VALUES = {
  fullName: '',
  companyName: '',
  phone: '',
  email: '',
  service: SERVICE_OPTIONS[0],
  message: '',
};

export default function ContactForm({ preselectedService }) {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState(null);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    if (preselectedService && SERVICE_OPTIONS.includes(preselectedService)) {
      setValues((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const nextValues = { ...values, [name]: value };
    setValues(nextValues);

    if (touched[name]) {
      const nextErrors = validateEnquiryForm(nextValues);
      setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const nextErrors = validateEnquiryForm(values);
    setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    setSubmitResult(null);

    const validationErrors = validateEnquiryForm(values);
    setErrors(validationErrors);
    setTouched({
      fullName: true,
      companyName: true,
      phone: true,
      email: true,
      service: true,
      message: true,
    });

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await submitEnquiryDemo(values);
      setSubmitResult(result);
    } catch (err) {
      setSubmitError(err.message || 'Unable to process enquiry preview. Please contact via phone or email.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const buildDirectEmailHref = () => {
    const subject = encodeURIComponent(
      `Business Enquiry: ${values.service} - ${values.fullName || 'JAYKAY TRANS Website'}`
    );
    const body = encodeURIComponent(
      `Name: ${values.fullName}\nCompany: ${values.companyName || 'N/A'}\nPhone: ${values.phone}\nEmail: ${values.email}\nService Required: ${values.service}\n\nRequirement:\n${values.message}`
    );
    return `mailto:${COMPANY_INFO.email}?subject=${subject}&body=${body}`;
  };

  const buildDirectWhatsAppHref = () => {
    const text = encodeURIComponent(
      `Hello JAYKAY TRANS,\nName: ${values.fullName}\nCompany: ${values.companyName || 'N/A'}\nService: ${values.service}\nPhone: ${values.phone}\nMessage: ${values.message}`
    );
    return `https://wa.me/91${COMPANY_INFO.mobile}?text=${text}`;
  };

  const inputBase =
    'w-full rounded-lg border bg-white px-4 py-3 text-sm text-brand-ink placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2';

  const getFieldClass = (fieldName) =>
    `${inputBase} ${
      errors[fieldName]
        ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
        : 'border-slate-300 focus:border-brand-forest focus:ring-emerald-100'
    }`;

  if (submitResult) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="bg-white rounded-2xl border border-emerald-950/15 shadow-elevated p-6 sm:p-8"
      >
        <div className="w-12 h-12 rounded-xl bg-emerald-100 text-brand-forest flex items-center justify-center mb-4">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="font-display text-2xl font-extrabold text-brand-ink">
          Enquiry Validated (Frontend Preview)
        </h3>
        <p className="mt-2 text-sm sm:text-base text-brand-muted leading-relaxed">
          Reference <span className="font-semibold text-brand-ink">{submitResult.referenceId}</span>{' '}
          prepared for <span className="font-semibold text-brand-ink">{submitResult.payload.service}</span>.
        </p>

        <div className="mt-4 rounded-xl bg-amber-50 border border-amber-200 p-4 text-xs sm:text-sm text-amber-950 leading-relaxed">
          <strong>Demonstration Mode:</strong> No backend server is connected to this static site, so
          this enquiry was not transmitted to a database. Send your prepared details immediately
          using email or WhatsApp below, or connect a backend API in{' '}
          <code className="font-mono text-xs bg-amber-100 px-1 py-0.5 rounded">
            src/services/enquiryApi.js
          </code>
          .
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={buildDirectEmailHref()}
            className="inline-flex items-center gap-2 rounded-lg bg-brand-forest px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-deep transition-colors"
          >
            <Mail className="w-4 h-4" />
            <span>Open in Email App</span>
          </a>
          <a
            href={buildDirectWhatsAppHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#16A34A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#15803D] transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Send via WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitResult(null);
              setValues(INITIAL_VALUES);
              setTouched({});
              setErrors({});
            }}
            className="inline-flex items-center rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-brand-ink hover:bg-brand-surface transition-colors"
          >
            Prepare Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white rounded-2xl border border-emerald-950/10 shadow-elevated p-6 sm:p-8 space-y-5"
    >
      <div className="border-b border-emerald-950/10 pb-4">
        <h3 className="font-display text-xl sm:text-2xl font-extrabold text-brand-ink">
          Business Enquiry Form
        </h3>
        <p className="mt-1 text-xs sm:text-sm text-brand-muted">
          Share your operational requirements. Fields marked <span className="text-red-600">*</span> are required.
        </p>
      </div>

      {submitError && (
        <div
          role="alert"
          className="rounded-lg bg-red-50 border border-red-200 p-3.5 text-sm text-red-800 flex items-start gap-2.5"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{submitError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="fullName" className="block text-sm font-semibold text-brand-ink mb-1.5">
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            value={values.fullName}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'fullName-error' : undefined}
            className={getFieldClass('fullName')}
            required
          />
          {errors.fullName && (
            <p id="fullName-error" className="mt-1.5 text-xs font-medium text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.fullName}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="companyName" className="block text-sm font-semibold text-brand-ink mb-1.5">
            Company / Organization Name
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            autoComplete="organization"
            placeholder="Institution or company name"
            value={values.companyName}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.companyName)}
            aria-describedby={errors.companyName ? 'companyName-error' : undefined}
            className={getFieldClass('companyName')}
          />
          {errors.companyName && (
            <p id="companyName-error" className="mt-1.5 text-xs font-medium text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.companyName}</span>
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="phone" className="block text-sm font-semibold text-brand-ink mb-1.5">
            Phone Number <span className="text-red-600">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="e.g., 9940666291"
            value={values.phone}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
            className={getFieldClass('phone')}
            required
          />
          {errors.phone && (
            <p id="phone-error" className="mt-1.5 text-xs font-medium text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.phone}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-brand-ink mb-1.5">
            Email Address <span className="text-red-600">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@organization.com"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className={getFieldClass('email')}
            required
          />
          {errors.email && (
            <p id="email-error" className="mt-1.5 text-xs font-medium text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="service" className="block text-sm font-semibold text-brand-ink mb-1.5">
          Service Required <span className="text-red-600">*</span>
        </label>
        <select
          id="service"
          name="service"
          value={values.service}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={Boolean(errors.service)}
          aria-describedby={errors.service ? 'service-error' : undefined}
          className={getFieldClass('service')}
          required
        >
          {SERVICE_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        {errors.service && (
          <p id="service-error" className="mt-1.5 text-xs font-medium text-red-600 flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{errors.service}</span>
          </p>
        )}
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-brand-ink mb-1.5">
          Message <span className="text-red-600">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Tell us about the work location, service scope, or schedule requirements..."
          value={values.message}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'message-error' : undefined}
          className={`${getFieldClass('message')} resize-y min-h-[110px]`}
          required
        />
        {errors.message && (
          <p id="message-error" className="mt-1.5 text-xs font-medium text-red-600 flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{errors.message}</span>
          </p>
        )}
      </div>

      <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <Button
          type="submit"
          variant="primary"
          size="md"
          disabled={isSubmitting}
          icon={isSubmitting ? Loader2 : Send}
          className={isSubmitting ? '[&>svg]:animate-spin' : ''}
        >
          {isSubmitting ? 'Validating Enquiry...' : 'Submit Business Enquiry'}
        </Button>

        <span className="text-xs text-brand-muted">
          Frontend demonstration — direct call/email options also available.
        </span>
      </div>
    </form>
  );
}
