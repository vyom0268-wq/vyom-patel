import React, { useState, useEffect, useMemo } from 'react';
import {
  X,
  CheckCircle2,
  Eye,
  EyeOff,
  Clock,
  ArrowRight,
  ArrowLeft,
  ChevronDown,
  Search,
} from 'lucide-react';
import {
  COMPARISON_ROWS,
  DOCUMENT_REQUIREMENTS,
  FAQ_ITEMS,
  LAUNCH_STEPS,
  LaunchStep,
} from '../data/globalSellingData';

/* -------------------------------------------------------------------------- */
/* 1. Auth Modal (Login & Start Selling Registration)                         */
/* -------------------------------------------------------------------------- */
interface AuthModalProps {
  isOpen: boolean;
  initialMode: 'login' | 'register';
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  initialMode,
  onClose,
}) => {
  const [step, setStep] = useState<'entry' | 'password' | 'register'>('entry');
  const [showHelp, setShowHelp] = useState(false);
  const [showLegalNote, setShowLegalNote] = useState<'terms' | 'privacy' | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [identifier, setIdentifier] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    setStep(initialMode === 'login' ? 'entry' : 'entry');
    setShowHelp(false);
    setShowLegalNote(null);
    setError('');
    setSuccessMessage('');
  }, [initialMode, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleEntryContinue = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const val = identifier.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
    const digits = val.replace(/\D/g, '');
    const isPhone = digits.length >= 10 && digits.length <= 13;

    if (!isEmail && !isPhone) {
      setError('Enter a valid email address or 10-digit mobile number.');
      return;
    }

    if (isEmail) {
      setEmail(val);
    } else {
      setPhone(val);
    }
    setStep('password');
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setSuccessMessage(
      `Signed in to IndusBridge Seller Central as ${identifier.trim()}. Redirecting to your India-to-USA registration checklist.`
    );
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!businessName.trim()) {
      setError('Please enter your Indian business or brand name.');
      return;
    }
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!emailOk) {
      setError('Please enter a valid business email address.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setSuccessMessage(
      `Seller Central profile created for ${businessName.trim()}. Check ${email.trim()} for your India-to-USA verification packet.`
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-white overflow-y-auto flex flex-col justify-between"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      {/* Top Bar with Return to Guide Button */}
      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 pt-4 flex items-center justify-between">
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-[#161E27] py-1.5 px-2.5 rounded-md hover:bg-slate-100 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Guide</span>
        </button>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close portal"
          className="w-8 h-8 rounded-full flex items-center justify-center text-slate-500 hover:bg-slate-100 hover:text-[#161E27] transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Main Centered Seller Central Portal Layout */}
      <div className="w-full max-w-[380px] mx-auto px-4 pt-2 pb-10">
        {/* Centered Brand Wordmark Matching Screenshot */}
        <div className="flex flex-col items-center justify-center mb-5 select-none">
          <div className="inline-flex items-baseline gap-1.5">
            <span className="relative inline-flex flex-col items-start">
              <span className="font-display font-extrabold text-[26px] tracking-[-0.04em] text-[#0F1111] leading-none">
                indusbridge
              </span>
              <svg
                width="96"
                height="12"
                viewBox="0 0 96 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="mt-0.5 ml-3"
                aria-hidden="true"
              >
                <path
                  d="M2 2.5C28 11.5 64 11.5 90 3.5"
                  stroke="#FF6200"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                <path
                  d="M84 1.5L91.5 3.3L87.5 9.5"
                  stroke="#FF6200"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="font-display font-semibold text-[22px] tracking-[-0.02em] text-[#0F1111] leading-none">
              seller central
            </span>
          </div>
        </div>

        {/* Main Bordered Card */}
        <div className="bg-white border border-[#D5D9D9] rounded-lg p-6 sm:p-7">
          {successMessage ? (
            <div className="text-center py-4">
              <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
              <h2
                id="auth-modal-title"
                className="mt-3 font-display text-xl font-bold text-[#0F1111]"
              >
                Seller Account Ready
              </h2>
              <p className="mt-2 text-[13.5px] text-[#334155] leading-relaxed">
                {successMessage}
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 w-full py-2.5 px-4 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] border border-[#FCD200] text-[13.5px] font-medium text-[#0F1111] transition-colors cursor-pointer"
              >
                Continue to Launch Guide
              </button>
            </div>
          ) : step === 'entry' ? (
            <>
              <h1
                id="auth-modal-title"
                className="font-display text-[25px] font-medium text-[#0F1111] tracking-[-0.02em] leading-[1.2]"
              >
                Start selling with IndusBridge
              </h1>
              <p className="mt-2.5 text-[14px] text-[#0F1111] leading-[1.45]">
                To register, sign in with your existing IndusBridge account.
              </p>

              <form onSubmit={handleEntryContinue} noValidate className="mt-4 space-y-3.5">
                <div>
                  <label
                    htmlFor="portal-identifier"
                    className="block text-[13px] font-bold text-[#0F1111] mb-1"
                  >
                    Enter mobile number or email
                  </label>
                  <input
                    id="portal-identifier"
                    type="text"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    autoFocus
                    className="w-full px-3 py-2 text-[14px] text-[#0F1111] bg-white border border-[#888C8C] rounded-[4px] focus:outline-none focus:border-[#007185] focus:ring-2 focus:ring-[#C8F3FA]"
                  />
                </div>

                {error && (
                  <p className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded px-3 py-2">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full py-2 px-4 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] border border-[#FCD200] text-[13.5px] font-normal text-[#0F1111] shadow-[0_1px_2px_rgba(15,17,17,0.1)] transition-colors cursor-pointer"
                >
                  Continue
                </button>
              </form>

              <p className="mt-4 text-[12px] text-[#0F1111] leading-[1.45]">
                By continuing, you agree to IndusBridge&apos;s{' '}
                <button
                  type="button"
                  onClick={() =>
                    setShowLegalNote((prev) => (prev === 'terms' ? null : 'terms'))
                  }
                  className="text-[#0066C0] hover:text-[#C45500] underline underline-offset-2"
                >
                  Conditions of Use
                </button>{' '}
                and{' '}
                <button
                  type="button"
                  onClick={() =>
                    setShowLegalNote((prev) => (prev === 'privacy' ? null : 'privacy'))
                  }
                  className="text-[#0066C0] hover:text-[#C45500] underline underline-offset-2"
                >
                  Privacy Notice
                </button>
                .
              </p>

              {showLegalNote && (
                <div className="mt-2.5 p-2.5 rounded bg-slate-50 border border-slate-200 text-[11.5px] text-slate-600 leading-relaxed">
                  {showLegalNote === 'terms'
                    ? 'Demo onboarding portal for India-to-USA global selling readiness. No external marketplace charges apply here.'
                    : 'Your entered details are processed locally in this browser session only for demonstration purposes.'}
                </div>
              )}

              {/* Need help? toggle */}
              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => setShowHelp((prev) => !prev)}
                  aria-expanded={showHelp}
                  className="inline-flex items-center gap-1 text-[13px] text-[#0066C0] hover:text-[#C45500] hover:underline"
                >
                  <span>Need help?</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-[#0F1111] transition-transform ${
                      showHelp ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {showHelp && (
                  <div className="mt-2 pl-2 space-y-1.5 text-[12.5px] text-[#0066C0]">
                    <button
                      type="button"
                      onClick={() => {
                        setError('');
                        setStep('register');
                      }}
                      className="block hover:underline text-left"
                    >
                      Register a new Indian business account
                    </button>
                    <p className="text-[12px] text-slate-600">
                      Use your GST/business email or +91 mobile number to continue.
                    </p>
                  </div>
                )}
              </div>
            </>
          ) : step === 'password' ? (
            <>
              <h1
                id="auth-modal-title"
                className="font-display text-[24px] font-medium text-[#0F1111] tracking-[-0.02em]"
              >
                Sign in
              </h1>
              <div className="mt-2 flex items-center justify-between gap-2 text-[13px]">
                <span className="text-[#0F1111] truncate">{identifier}</span>
                <button
                  type="button"
                  onClick={() => {
                    setError('');
                    setStep('entry');
                  }}
                  className="text-[#0066C0] hover:underline shrink-0"
                >
                  Change
                </button>
              </div>

              <form onSubmit={handlePasswordSubmit} noValidate className="mt-4 space-y-3.5">
                <div>
                  <label
                    htmlFor="portal-password"
                    className="block text-[13px] font-bold text-[#0F1111] mb-1"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="portal-password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      autoFocus
                      placeholder="Minimum 6 characters"
                      className="w-full px-3 py-2 pr-9 text-[14px] text-[#0F1111] bg-white border border-[#888C8C] rounded-[4px] focus:outline-none focus:border-[#007185] focus:ring-2 focus:ring-[#C8F3FA]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-[#0F1111]"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {error && (
                  <p className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded px-3 py-2">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full py-2 px-4 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] border border-[#FCD200] text-[13.5px] font-normal text-[#0F1111] shadow-[0_1px_2px_rgba(15,17,17,0.1)] transition-colors cursor-pointer"
                >
                  Sign in
                </button>
              </form>
            </>
          ) : (
            <>
              <h1
                id="auth-modal-title"
                className="font-display text-[24px] font-medium text-[#0F1111] tracking-[-0.02em]"
              >
                Create account
              </h1>
              <p className="mt-1 text-[13px] text-slate-600">
                Set up your IndusBridge global selling profile.
              </p>

              <form onSubmit={handleRegisterSubmit} noValidate className="mt-4 space-y-3">
                <div>
                  <label
                    htmlFor="reg-biz"
                    className="block text-[13px] font-bold text-[#0F1111] mb-1"
                  >
                    Business or brand name
                  </label>
                  <input
                    id="reg-biz"
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="e.g., Jaipur Craft Exports"
                    className="w-full px-3 py-2 text-[14px] text-[#0F1111] bg-white border border-[#888C8C] rounded-[4px] focus:outline-none focus:border-[#007185] focus:ring-2 focus:ring-[#C8F3FA]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="reg-email"
                    className="block text-[13px] font-bold text-[#0F1111] mb-1"
                  >
                    Business email
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="founder@business.in"
                    className="w-full px-3 py-2 text-[14px] text-[#0F1111] bg-white border border-[#888C8C] rounded-[4px] focus:outline-none focus:border-[#007185] focus:ring-2 focus:ring-[#C8F3FA]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="reg-phone"
                    className="block text-[13px] font-bold text-[#0F1111] mb-1"
                  >
                    Mobile number (+91)
                  </label>
                  <input
                    id="reg-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98200 00000"
                    className="w-full px-3 py-2 text-[14px] text-[#0F1111] bg-white border border-[#888C8C] rounded-[4px] focus:outline-none focus:border-[#007185] focus:ring-2 focus:ring-[#C8F3FA]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="reg-pass"
                    className="block text-[13px] font-bold text-[#0F1111] mb-1"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="reg-pass"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="At least 6 characters"
                      className="w-full px-3 py-2 pr-9 text-[14px] text-[#0F1111] bg-white border border-[#888C8C] rounded-[4px] focus:outline-none focus:border-[#007185] focus:ring-2 focus:ring-[#C8F3FA]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-[#0F1111]"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {error && (
                  <p className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded px-3 py-2">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full py-2 px-4 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] border border-[#FCD200] text-[13.5px] font-normal text-[#0F1111] shadow-[0_1px_2px_rgba(15,17,17,0.1)] transition-colors cursor-pointer"
                >
                  Create your IndusBridge account
                </button>
              </form>

              <div className="mt-4 pt-3 border-t border-slate-200 text-[13px] text-[#0F1111]">
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setError('');
                    setStep('entry');
                  }}
                  className="text-[#0066C0] hover:underline font-medium"
                >
                  Sign in
                </button>
              </div>
            </>
          )}
        </div>

        {/* "New to IndusBridge?" Divider & Create Account Pill Button */}
        {!successMessage && step !== 'register' && (
          <div className="mt-5">
            <div className="relative flex items-center justify-center mb-3.5">
              <div className="w-full border-t border-[#E7E7E7]" aria-hidden="true" />
              <span className="px-2.5 bg-white text-[12px] text-[#767676] whitespace-nowrap">
                New to IndusBridge?
              </span>
              <div className="w-full border-t border-[#E7E7E7]" aria-hidden="true" />
            </div>

            <button
              type="button"
              onClick={() => {
                setError('');
                setStep('register');
              }}
              className="w-full py-2 px-4 rounded-full bg-white hover:bg-[#F7FAFA] border border-[#D5D9D9] shadow-[0_2px_5px_rgba(213,217,217,0.5)] text-[13px] text-[#0F1111] transition-colors cursor-pointer"
            >
              Create your IndusBridge account
            </button>
          </div>
        )}
      </div>

      {/* Bottom Portal Footer Strip */}
      <footer className="border-t border-slate-200/80 bg-gradient-to-b from-[#F7F7F7] to-white py-7 px-4 text-center">
        <p className="text-[11.5px] text-[#565959]">
          &copy; 1996-2026, IndusBridge Global Advisory. Independent India-to-USA Seller Portal.
        </p>
      </footer>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. Step Detail Modal                                                       */
/* -------------------------------------------------------------------------- */
interface StepDetailModalProps {
  step: LaunchStep | null;
  onClose: () => void;
  onStartSelling: () => void;
}

export const StepDetailModal: React.FC<StepDetailModalProps> = ({
  step,
  onClose,
  onStartSelling,
}) => {
  useEffect(() => {
    if (!step) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [step, onClose]);

  if (!step) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/60 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="step-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white border border-slate-200 rounded-xl w-full max-w-lg shadow-xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <div className="flex items-center gap-2 text-xs font-mono font-semibold text-orange-600">
            <span>STEP {step.stepNumber}</span>
            <span className="text-slate-300" aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 text-slate-600 font-sans">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              {step.estimatedTime}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close step details"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 hover:text-navy-900"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div>
            <h2 id="step-modal-title" className="font-display text-xl font-bold text-navy-900">
              {step.title}
            </h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              {step.overview}
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
            <h3 className="text-xs font-semibold text-navy-900 mb-3">
              Operational Action Checklist
            </h3>
            <ul className="space-y-2.5">
              {step.actionChecklist.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="text-xs text-slate-600 bg-orange-50/70 border border-orange-200/80 rounded-lg p-3.5">
            <strong className="font-semibold text-navy-900">Advisory Note: </strong>
            {step.keyTip}
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-700 hover:text-navy-900 min-h-[40px]"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onStartSelling();
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors min-h-[40px]"
            >
              <span>Start Selling</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. Fulfillment Compare Modal (FBA vs FBM)                                  */
/* -------------------------------------------------------------------------- */
interface CompareModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStartSelling: () => void;
}

export const CompareModal: React.FC<CompareModalProps> = ({
  isOpen,
  onClose,
  onStartSelling,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/60 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="compare-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white border border-slate-200 rounded-xl w-full max-w-3xl shadow-xl overflow-hidden max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <h2 id="compare-modal-title" className="font-display text-lg font-bold text-navy-900">
            FBA vs. FBM Fulfillment Comparison
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close comparison"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 hover:text-navy-900"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto">
          <div className="overflow-x-auto border border-slate-200 rounded-lg">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-navy-900">
                  <th className="py-3.5 px-4">Operational Dimension</th>
                  <th className="py-3.5 px-4">Fulfillment by Amazon (FBA)</th>
                  <th className="py-3.5 px-4">Fulfilled by Merchant (FBM)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.dimension} className="hover:bg-slate-50/50">
                    <td className="py-3.5 px-4 font-semibold text-navy-900">
                      {row.dimension}
                    </td>
                    <td className="py-3.5 px-4 text-slate-700">{row.fba}</td>
                    <td className="py-3.5 px-4 text-slate-700">{row.fbm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs text-slate-500">
              Many Indian sellers launch with FBM air parcels to validate demand, then transition top SKUs to FBA.
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onStartSelling();
              }}
              className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-xs font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
            >
              <span>Start Selling</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 4. Legal & About Modal                                                     */
/* -------------------------------------------------------------------------- */
interface LegalModalProps {
  type: 'about' | 'privacy' | 'terms' | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ type, onClose }) => {
  useEffect(() => {
    if (!type) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [type, onClose]);

  if (!type) return null;

  const contentMap = {
    about: {
      title: 'About IndusBridge Global Export Advisory',
      paragraphs: [
        'IndusBridge provides structured cross-border export education and readiness workflows designed specifically for Indian manufacturers, D2C brands, and MSMEs looking to sell in the United States.',
        'Our resources cover product selection, Indian export documentation (IEC, GST, e-FIRA), US tax declarations (W-8BEN), and international fulfillment options (FBA and FBM).',
        'IndusBridge operates as an independent advisory platform and is not affiliated with, certified by, or endorsed by Amazon.com, Inc.',
      ],
    },
    privacy: {
      title: 'Privacy Policy',
      paragraphs: [
        'We collect only the contact and business readiness details you voluntarily submit through our inquiry or registration forms (such as your name, email address, phone number, and product category notes).',
        'Submitted information is used solely to provide export onboarding guidance and respond to your inquiries. We do not sell or rent seller contact information to third parties.',
        'For data deletion or privacy requests, contact advisory@indusbridge-export.example.',
      ],
    },
    terms: {
      title: 'Terms & Conditions',
      paragraphs: [
        'All market statistics, revenue benchmarks, and seller case profiles presented on IndusBridge are illustrative educational examples and do not constitute legal, tax, customs, or financial advice, nor do they guarantee marketplace sales performance.',
        'Exporters remain solely responsible for verifying product compliance with Indian export laws (DGFT, Customs, RBI) and United States import regulations (CBP, FDA, CPSC, USPTO).',
        'Marketplace trademarks referenced for educational explanation remain the property of their respective owners.',
      ],
    },
  }[type];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/60 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white border border-slate-200 rounded-xl w-full max-w-lg shadow-xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <h2 id="legal-modal-title" className="font-display text-lg font-bold text-navy-900">
            {contentMap.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 hover:text-navy-900"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-4 text-sm text-slate-600 leading-relaxed">
          {contentMap.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <div className="pt-2 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-white bg-navy-900 hover:bg-navy-800 rounded-lg transition-colors min-h-[40px]"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 5. Guide Search Modal                                                      */
/* -------------------------------------------------------------------------- */
interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface SearchEntry {
  category: string;
  title: string;
  description: string;
  targetId: string;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const allEntries: SearchEntry[] = useMemo(() => {
    const stepEntries = LAUNCH_STEPS.map((s) => ({
      category: `Step ${s.stepNumber}`,
      title: s.title,
      description: s.shortDesc,
      targetId: 'how-it-works',
    }));
    const docEntries = DOCUMENT_REQUIREMENTS.map((d) => ({
      category: 'Document',
      title: d.title,
      description: d.summary,
      targetId: 'requirements',
    }));
    const faqEntries = FAQ_ITEMS.map((f) => ({
      category: 'FAQ',
      title: f.question,
      description: f.answer,
      targetId: 'faq',
    }));
    return [
      ...stepEntries,
      ...docEntries,
      {
        category: 'Fulfillment',
        title: 'Fulfillment by Amazon (FBA) vs. Fulfilled by Merchant (FBM)',
        description: 'Compare US warehouse storage, shipping speed, returns, and fee structures.',
        targetId: 'fulfillment',
      },
      ...faqEntries,
    ];
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allEntries.slice(0, 6);
    return allEntries.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [query, allEntries]);

  if (!isOpen) return null;

  const jumpTo = (targetId: string) => {
    onClose();
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-navy-950/60 backdrop-blur-xs p-4 pt-16 sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-labelledby="search-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white border border-slate-200 rounded-xl w-full max-w-xl shadow-xl overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-200">
          <Search className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
          <input
            id="search-modal-title"
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search steps, PAN/IEC documents, FBA, fees, or FAQs..."
            className="w-full text-sm text-navy-900 placeholder:text-slate-400 focus:outline-none py-1.5"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 hover:text-navy-900 shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 p-2">
          {results.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500">
              No guide topics matched &ldquo;{query}&rdquo;. Try &ldquo;FBA&rdquo;, &ldquo;PAN&rdquo;, or &ldquo;shipping&rdquo;.
            </div>
          ) : (
            results.map((entry) => (
              <button
                key={`${entry.category}-${entry.title}`}
                type="button"
                onClick={() => jumpTo(entry.targetId)}
                className="w-full text-left px-3 py-3 rounded-lg hover:bg-slate-50 transition-colors flex items-start justify-between gap-3 group"
              >
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold text-[#FF6200]">
                    {entry.category}
                  </div>
                  <div className="text-sm font-semibold text-navy-900 group-hover:text-[#FF6200] transition-colors truncate">
                    {entry.title}
                  </div>
                  <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                    {entry.description}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#FF6200] shrink-0 mt-1" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
