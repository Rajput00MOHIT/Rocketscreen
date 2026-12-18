'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ChevronDown, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import {
  getCountries,
  getCountryCallingCode,
  type CountryCode,
} from 'libphonenumber-js';
import { ROUTES } from '@/lib/constants/routes';

export interface FreeTrialFormProps {
  onSuccess?: () => void;
  onNotification?: (message: string, isError?: boolean) => void;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function FreeTrialForm({ onSuccess, onNotification }: FreeTrialFormProps) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [country, setCountry] = useState<CountryCode>('US');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [createNewOrg, setCreateNewOrg] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [receiveUpdates, setReceiveUpdates] = useState(true);
  const [captchaVerified, setCaptchaVerified] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [generalError, setGeneralError] = useState<string | null>(null);

  const countryOptions = useMemo(() => {
    const regionNames =
      typeof Intl !== 'undefined' && typeof Intl.DisplayNames === 'function'
        ? new Intl.DisplayNames(['en'], { type: 'region' })
        : null;

    return getCountries()
      .map((iso) => {
        const dialCode = `+${getCountryCallingCode(iso)}`;
        const name = regionNames?.of(iso) ?? iso;
        return { iso, dialCode, name };
      })
      .sort((a, b) => a.name.localeCompare(b.name));
  }, []);

  const selectedDialCode = `+${getCountryCallingCode(country)}`;

  const clearError = (field: string) => {
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};

    if (!firstName.trim()) nextErrors.firstName = 'First name is required.';
    if (!lastName.trim()) nextErrors.lastName = 'Last name is required.';

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      nextErrors.email = 'Company email is required.';
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!password) {
      nextErrors.password = 'Password is required.';
    } else if (password.length < 8) {
      nextErrors.password = 'Password must be at least 8 characters.';
    }

    if (!confirmPassword) {
      nextErrors.confirmPassword = 'Confirm your password.';
    } else if (confirmPassword !== password) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }

    if (!acceptTerms) {
      nextErrors.acceptTerms = 'Please accept the Terms and Conditions and Privacy Policy.';
    }

    if (!captchaVerified) {
      nextErrors.captcha = 'Please complete the verification check.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading) return;

    setGeneralError(null);
    if (!validate()) return;

    setIsLoading(true);
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          phone: phone.trim() ? `${selectedDialCode} ${phone.trim()}` : '',
          email: email.trim(),
          password,
          createNewOrg,
          acceptTerms,
          receiveUpdates,
        }),
      });

      const data = await res.json().catch(() => null);
      if (res.ok) {
        onNotification?.(
          data?.mode === 'sandbox'
            ? 'Trial account validated (sandbox mode — connect BACKEND_API_URL for live redirect).'
            : 'Account created! Redirecting to your trial...',
          false
        );
        onSuccess?.();
        if (data?.mode !== 'sandbox') {
          window.location.href = data?.redirectUrl || ROUTES.app.dashboard;
        }
      } else {
        const msg =
          data?.message ||
          'Unable to complete sign up right now. Please try again or start your trial at app.rocketscreens.com.';
        setGeneralError(msg);
        onNotification?.(msg, true);
      }
    } catch {
      const msg =
        "We can't reach the sign-up service right now. Please try again in a minute.";
      setGeneralError(msg);
      onNotification?.(msg, true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="rs-login-form">
      {generalError && (
        <div className="rs-login-alert" role="alert">
          {generalError}
        </div>
      )}

      {/* Row 1: First Name & Last Name */}
      <div className="rs-signup-row">
        <div className="rs-login-field">
          <label htmlFor="signup-first-name" className="rs-login-label">
            First Name <span className="rs-login-required">*</span>
          </label>
          <input
            id="signup-first-name"
            type="text"
            value={firstName}
            onChange={(e) => {
              setFirstName(e.target.value);
              clearError('firstName');
            }}
            placeholder="First Name"
            autoComplete="given-name"
            required
            disabled={isLoading}
            className={`rs-login-input ${errors.firstName ? 'has-error' : ''}`}
          />
          {errors.firstName && <p className="rs-login-error">{errors.firstName}</p>}
        </div>

        <div className="rs-login-field">
          <label htmlFor="signup-last-name" className="rs-login-label">
            Last Name <span className="rs-login-required">*</span>
          </label>
          <input
            id="signup-last-name"
            type="text"
            value={lastName}
            onChange={(e) => {
              setLastName(e.target.value);
              clearError('lastName');
            }}
            placeholder="Last Name"
            autoComplete="family-name"
            required
            disabled={isLoading}
            className={`rs-login-input ${errors.lastName ? 'has-error' : ''}`}
          />
          {errors.lastName && <p className="rs-login-error">{errors.lastName}</p>}
        </div>
      </div>

      {/* Row 2: Phone Number (with inline left Country Code) & Company Email */}
      <div className="rs-signup-row">
        <div className="rs-login-field">
          <label htmlFor="signup-phone" className="rs-login-label">
            Phone Number
          </label>
          <div className="rs-phone-inline">
            <div className="rs-phone-code-wrap">
              <span className="rs-phone-code-display" aria-hidden="true">
                <span>{selectedDialCode}</span>
                <ChevronDown size={13} strokeWidth={2.2} />
              </span>
              <select
                aria-label="Country code"
                value={country}
                onChange={(e) => setCountry(e.target.value as CountryCode)}
                disabled={isLoading}
                className="rs-phone-inline-select"
              >
                {countryOptions.map((c) => (
                  <option key={c.iso} value={c.iso}>
                    {c.name} ({c.dialCode})
                  </option>
                ))}
              </select>
            </div>
            <input
              id="signup-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone Number"
              autoComplete="tel"
              disabled={isLoading}
              className="rs-phone-inline-input"
            />
          </div>
        </div>

        <div className="rs-login-field">
          <label htmlFor="signup-email" className="rs-login-label">
            Company Email <span className="rs-login-required">*</span>
          </label>
          <input
            id="signup-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              clearError('email');
            }}
            placeholder="Company Email"
            autoComplete="email"
            required
            disabled={isLoading}
            className={`rs-login-input ${errors.email ? 'has-error' : ''}`}
          />
          {errors.email && <p className="rs-login-error">{errors.email}</p>}
        </div>
      </div>

      {/* Row 3: Password (Full Width) */}
      <div className="rs-login-field">
        <label htmlFor="signup-password" className="rs-login-label">
          Password <span className="rs-login-required">*</span>
        </label>
        <div className="rs-login-input-wrapper">
          <input
            id="signup-password"
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              clearError('password');
            }}
            placeholder="Password"
            autoComplete="new-password"
            required
            disabled={isLoading}
            className={`rs-login-input rs-login-password-input ${errors.password ? 'has-error' : ''}`}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="rs-login-password-toggle"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
        {errors.password && <p className="rs-login-error">{errors.password}</p>}
      </div>

      {/* Row 4: Confirm Password (Full Width) */}
      <div className="rs-login-field">
        <label htmlFor="signup-confirm-password" className="rs-login-label">
          Confirm Password <span className="rs-login-required">*</span>
        </label>
        <div className="rs-login-input-wrapper">
          <input
            id="signup-confirm-password"
            type={showConfirmPassword ? 'text' : 'password'}
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              clearError('confirmPassword');
            }}
            placeholder="Confirm password"
            autoComplete="new-password"
            required
            disabled={isLoading}
            className={`rs-login-input rs-login-password-input ${
              errors.confirmPassword ? 'has-error' : ''
            }`}
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="rs-login-password-toggle"
            aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
          >
            {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
        {errors.confirmPassword && (
          <p className="rs-login-error">{errors.confirmPassword}</p>
        )}
      </div>

      {/* Checkboxes */}
      <div className="rs-signup-checkboxes">
        <label className="rs-login-checkbox-label">
          <input
            type="checkbox"
            checked={createNewOrg}
            onChange={(e) => setCreateNewOrg(e.target.checked)}
            className="rs-login-checkbox"
            disabled={isLoading}
          />
          <span>Create new organization (if you don&apos;t have one yet)</span>
        </label>

        <div>
          <label className="rs-login-checkbox-label">
            <input
              type="checkbox"
              checked={acceptTerms}
              onChange={(e) => {
                setAcceptTerms(e.target.checked);
                clearError('acceptTerms');
              }}
              className="rs-login-checkbox"
              disabled={isLoading}
            />
            <span>
              I accept the{' '}
              <Link href="/terms-and-conditions" className="rs-login-create-link">
                Terms and Conditions
              </Link>{' '}
              and the{' '}
              <Link href="/privacy-policy" className="rs-login-create-link">
                Privacy Policy
              </Link>
              . <span className="rs-login-required">*</span>
            </span>
          </label>
          {errors.acceptTerms && <p className="rs-login-error">{errors.acceptTerms}</p>}
        </div>

        <label className="rs-login-checkbox-label">
          <input
            type="checkbox"
            checked={receiveUpdates}
            onChange={(e) => setReceiveUpdates(e.target.checked)}
            className="rs-login-checkbox"
            disabled={isLoading}
          />
          <span>
            I want to receive emails on new features, promotions, and learning resources.
          </span>
        </label>
      </div>

      {/* Captcha Verification Box */}
      <div className="rs-login-field">
        <div className={`rs-captcha-box ${errors.captcha ? 'has-error' : ''}`}>
          <label className="rs-login-checkbox-label">
            <input
              type="checkbox"
              checked={captchaVerified}
              onChange={(e) => {
                setCaptchaVerified(e.target.checked);
                clearError('captcha');
              }}
              className="rs-login-checkbox"
              disabled={isLoading}
            />
            <span>I&apos;m not a robot</span>
          </label>
          <span className="rs-captcha-badge" aria-hidden="true">
            <ShieldCheck size={20} />
            <span>CAPTCHA</span>
          </span>
        </div>
        {errors.captcha && <p className="rs-login-error">{errors.captcha}</p>}
      </div>

      {/* Sign up CTA */}
      <button
        type="submit"
        disabled={isLoading}
        className="rs-login-submit-btn"
        aria-label="Sign up"
      >
        {isLoading ? (
          <span className="rs-login-submit-loading">
            <span className="rs-login-spinner" aria-hidden="true" />
            <span>Creating account...</span>
          </span>
        ) : (
          'Sign up'
        )}
      </button>

      {/* Already have an account? */}
      <div className="rs-login-register-prompt">
        <span>Already have an account? </span>
        <Link href="/login" replace className="rs-login-create-link">
          Sign in
        </Link>
      </div>
    </form>
  );
}
