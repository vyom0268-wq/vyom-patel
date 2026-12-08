import React, { useState, useRef } from 'react';
import { ArrowRight, CheckCircle2, Mail, Phone, MapPin, Send } from 'lucide-react';

interface ContactSectionProps {
  onGetStarted: () => void;
}

interface FormValues {
  name: string;
  email: string;
  phone: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onGetStarted }) => {
  const nameInputRef = useRef<HTMLInputElement>(null);
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);

  const focusContactForm = () => {
    const formEl = document.getElementById('contact');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' });
    }
    setTimeout(() => {
      nameInputRef.current?.focus();
    }, 350);
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid business or personal email address.';
    }

    const digitsOnly = values.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      nextErrors.phone = 'Please enter a valid 10 to 15 digit phone number.';
    }

    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message = 'Please share a brief message about your products (min 10 characters).';
    }

    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSubmittedData({ ...values });
      setValues({ name: '', email: '', phone: '', message: '' });
    }
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <>
      {/* Final Full-Width CTA Section */}
      <section className="py-16 lg:py-20 bg-navy-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold text-orange-400 tracking-wide">
            Cross-Border Export Readiness
          </p>
          <h2
            className="mt-3 font-display font-bold text-white tracking-tight max-w-3xl mx-auto"
            style={{ fontSize: 'clamp(1.85rem, 3.5vw, 3rem)', textWrap: 'balance' }}
          >
            Your Global Business Journey Starts Here
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-xl mx-auto leading-relaxed">
            Take your first step towards international business expansion.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onGetStarted}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm sm:text-base font-bold text-[#161E27] bg-[#FF6200] hover:bg-[#E55800] rounded-full transition-colors whitespace-nowrap min-h-[46px]"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={focusContactForm}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm sm:text-base font-bold text-white border border-white/40 hover:bg-white/10 rounded-full transition-colors whitespace-nowrap min-h-[46px]"
            >
              <span>Contact Us</span>
            </button>
          </div>
        </div>
      </section>

      {/* Lead Capture & Contact Form Section */}
      <section
        id="contact"
        className="py-16 lg:py-24 bg-white border-b border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Contact Details Column */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-orange-600 tracking-wide">
                Seller Advisory Desk
              </p>
              <h2
                className="mt-2 font-display font-bold text-navy-900 tracking-tight"
                style={{ fontSize: 'clamp(1.65rem, 2.8vw, 2.25rem)', textWrap: 'balance' }}
              >
                Speak With Our Export Readiness Team
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                Have questions about product eligibility, IEC & GST requirements, or choosing
                between FBA and FBM? Send us your details for a structured export guide response.
              </p>

              <div className="mt-8 space-y-5 border-t border-slate-200 pt-6">
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-medium text-slate-500">Email</div>
                    <a
                      href="mailto:advisory@indusbridge-export.example"
                      className="text-sm font-semibold text-navy-900 hover:text-orange-600 transition-colors"
                    >
                      advisory@indusbridge-export.example
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-medium text-slate-500">India Seller Desk</div>
                    <div className="text-sm font-semibold text-navy-900 font-mono tabular-nums">
                      +91 22 4000 8200
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      Monday – Friday · 9:30 AM to 6:30 PM IST
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-medium text-slate-500">Office</div>
                    <div className="text-sm font-semibold text-navy-900">
                      Bandra Kurla Complex, Mumbai, Maharashtra 400051
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Validated Contact Form Column */}
            <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-8">
              {submittedData ? (
                <div
                  className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8"
                  role="status"
                  aria-live="polite"
                >
                  <div className="flex items-center gap-3 text-emerald-700">
                    <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
                    <h3 className="font-display text-xl font-bold text-navy-900">
                      Inquiry Received Successfully
                    </h3>
                  </div>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    Thank you, <strong className="text-navy-900">{submittedData.name}</strong>.
                    We have logged your export inquiry for{' '}
                    <span className="font-medium text-navy-900">{submittedData.email}</span> and
                    will follow up with India-to-USA onboarding guidance.
                  </p>
                  <div className="mt-5 pt-4 border-t border-slate-100 text-xs text-slate-500 space-y-1">
                    <div>Phone: <span className="font-mono">{submittedData.phone}</span></div>
                    <div>Summary: {submittedData.message}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmittedData(null)}
                    className="mt-6 inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-navy-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors min-h-[40px]"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-navy-900 mb-1.5"
                      >
                        Full Name <span className="text-orange-600">*</span>
                      </label>
                      <input
                        ref={nameInputRef}
                        id="contact-name"
                        type="text"
                        value={values.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        placeholder="e.g., Rohan Sharma"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-navy-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-600 ${
                          errors.name ? 'border-red-600' : 'border-slate-300'
                        }`}
                      />
                      {errors.name && (
                        <p id="contact-name-error" className="mt-1.5 text-xs text-red-700 font-medium">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-navy-900 mb-1.5"
                      >
                        Email Address <span className="text-orange-600">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={values.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder="rohan@company.in"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-navy-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-600 ${
                          errors.email ? 'border-red-600' : 'border-slate-300'
                        }`}
                      />
                      {errors.email && (
                        <p id="contact-email-error" className="mt-1.5 text-xs text-red-700 font-medium">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold text-navy-900 mb-1.5"
                    >
                      Phone Number <span className="text-orange-600">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={values.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      placeholder="+91 98200 00000"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                      className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-navy-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-600 ${
                        errors.phone ? 'border-red-600' : 'border-slate-300'
                      }`}
                    />
                    {errors.phone && (
                      <p id="contact-phone-error" className="mt-1.5 text-xs text-red-700 font-medium">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-navy-900 mb-1.5"
                    >
                      Message & Product Category <span className="text-orange-600">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={values.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      placeholder="Tell us what products you manufacture or source in India and your target timeline for launching in the USA..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-navy-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-600 resize-y ${
                        errors.message ? 'border-red-600' : 'border-slate-300'
                      }`}
                    />
                    {errors.message && (
                      <p id="contact-message-error" className="mt-1.5 text-xs text-red-700 font-medium">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <p className="text-xs text-slate-500">
                      We respect your business privacy and never share contact details with third parties.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-7 py-3 text-sm font-bold text-[#161E27] bg-[#FF6200] hover:bg-[#E55800] rounded-full transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
                    >
                      <Send className="w-4 h-4" />
                      <span>Submit Inquiry</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
