'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Eye, EyeOff } from 'lucide-react';
import { ROUTES } from '@/lib/constants/routes';

export interface LoginFormProps {
  onSuccess?: () => void;
  onNotification?: (message: string, isError?: boolean) => void;
  isResetMode?: boolean;
  onResetModeChange?: (reset: boolean) => void;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function LoginForm({
  onSuccess,
  onNotification,
  isResetMode = false,
  onResetModeChange,
}: LoginFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPasswordField, setShowPasswordField] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const [resetEmail, setResetEmail] = useState('');
  const [resetSent, setResetSent] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [generalError, setGeneralError] = useState<string | null>(null);

  const passwordInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (showPasswordField && !isResetMode) {
      passwordInputRef.current?.focus();
    }
  }, [showPasswordField, isResetMode]);

  const validateEmailValue = (value: string): boolean => {
    setEmailError(null);
    setGeneralError(null);

    const trimmedEmail = value.trim();
    if (!trimmedEmail) {
      setEmailError('Enter your email address.');
      return false;
    }
    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setEmailError("That doesn't look like an email address — check for typos.");
      return false;
    }
    return true;
  };

  const handleOpenReset = () => {
    setEmailError(null);
    setPasswordError(null);
    setGeneralError(null);
    setResetSent(false);
    setResetEmail(email);
    onResetModeChange?.(true);
  };

  const handleBackToLogin = () => {
    setEmailError(null);
    setGeneralError(null);
    setResetSent(false);
    onResetModeChange?.(false);
  };

  const handleResetSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading) return;
    if (!validateEmailValue(resetEmail)) return;

    setIsLoading(true);
    try {
      const res = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: resetEmail.trim() }),
      });

      if (res.ok) {
        setResetSent(true);
        onNotification?.('Password reset link sent to your email.', false);
      } else {
        setResetSent(true);
        onNotification?.(
          'If an account exists for that email, a reset link will arrive shortly.',
          false
        );
      }
    } catch {
      setResetSent(true);
      onNotification?.(
        'If an account exists for that email, a reset link will arrive shortly.',
        false
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading) return;

    if (!validateEmailValue(email)) return;

    // Step 1: Reveal password field when user clicks Continue with a valid email
    if (!showPasswordField) {
      setShowPasswordField(true);
      return;
    }

    // Step 2: Validate password and sign in
    setPasswordError(null);
    if (!password) {
      setPasswordError('Enter your password.');
      return;
    }

    setIsLoading(true);
    setGeneralError(null);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email.trim(),
          password,
          rememberMe,
        }),
      });

      const data = await res.json().catch(() => null);
      if (res.ok) {
        onNotification?.(
          data?.mode === 'sandbox'
            ? 'Signed in (sandbox mode — connect BACKEND_API_URL for live redirect).'
            : 'Login successful! Redirecting...',
          false
        );
        onSuccess?.();
        if (data?.mode !== 'sandbox') {
          window.location.href = data?.redirectUrl || ROUTES.app.dashboard;
        }
      } else {
        const msg =
          data?.message ||
          'Email or password is incorrect. Try again or reset your password.';
        setGeneralError(msg);
        onNotification?.(msg, true);
      }
    } catch {
      const msg =
        "We can't reach the sign-in service right now. Please try again in a minute.";
      setGeneralError(msg);
      onNotification?.(msg, true);
    } finally {
      setIsLoading(false);
    }
  };

  if (isResetMode) {
    return (
      <form onSubmit={handleResetSubmit} noValidate className="rs-login-form">
        <div className="rs-login-field">
          <label htmlFor="reset-email" className="rs-login-label">
            Don&apos;t remember your password?
          </label>
          <div className="rs-login-input-wrapper">
            <input
              id="reset-email"
              type="email"
              value={resetEmail}
              onChange={(e) => {
                setResetEmail(e.target.value);
                if (emailError) setEmailError(null);
              }}
              placeholder="Email"
              autoComplete="email"
              required
              aria-invalid={Boolean(emailError)}
              aria-describedby={emailError ? 'reset-email-error' : undefined}
              className={`rs-login-input ${emailError ? 'has-error' : ''}`}
              disabled={isLoading || resetSent}
            />
          </div>
          {emailError && (
            <p id="reset-email-error" className="rs-login-error">
              {emailError}
            </p>
          )}
        </div>

        {resetSent ? (
          <div className="rs-login-alert" role="status" style={{ backgroundColor: '#fdf2f8', color: '#9d174d', borderColor: '#fbcfe8' }}>
            If an account exists for <strong>{resetEmail.trim()}</strong>, we&apos;ve sent password reset instructions.
          </div>
        ) : (
          <button
            type="submit"
            disabled={isLoading}
            className="rs-login-submit-btn"
            aria-label="Send Email"
          >
            {isLoading ? (
              <span className="rs-login-submit-loading">
                <span className="rs-login-spinner" aria-hidden="true" />
                <span>Sending...</span>
              </span>
            ) : (
              'Send Email'
            )}
          </button>
        )}

        <div className="rs-login-register-prompt">
          <button
            type="button"
            onClick={handleBackToLogin}
            className="rs-login-forgot-link"
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
          >
            Back to Login
          </button>
        </div>
      </form>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="rs-login-form">
      {generalError && (
        <div className="rs-login-alert" role="alert">
          {generalError}
        </div>
      )}

      {/* Email Field */}
      <div className="rs-login-field">
        <label htmlFor="login-email" className="rs-login-label">
          Email <span className="rs-login-required">*</span>
        </label>
        <div className="rs-login-input-wrapper">
          <input
            id="login-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (emailError) setEmailError(null);
            }}
            placeholder="you@company.com"
            autoComplete="email"
            required
            aria-invalid={Boolean(emailError)}
            aria-describedby={emailError ? 'login-email-error' : undefined}
            className={`rs-login-input ${emailError ? 'has-error' : ''}`}
            disabled={isLoading}
          />
        </div>
        {emailError && (
          <p id="login-email-error" className="rs-login-error">
            {emailError}
          </p>
        )}
      </div>

      {/* Password Field (revealed after clicking Continue) */}
      {showPasswordField && (
        <>
          <div className="rs-login-field">
            <label htmlFor="login-password" className="rs-login-label">
              Password <span className="rs-login-required">*</span>
            </label>
            <div className="rs-login-input-wrapper">
              <input
                ref={passwordInputRef}
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (passwordError) setPasswordError(null);
                }}
                placeholder="••••••••••••"
                autoComplete="current-password"
                required
                aria-invalid={Boolean(passwordError)}
                aria-describedby={passwordError ? 'login-password-error' : undefined}
                className={`rs-login-input rs-login-password-input ${passwordError ? 'has-error' : ''}`}
                disabled={isLoading}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="rs-login-password-toggle"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                tabIndex={0}
              >
                {showPassword ? (
                  <EyeOff size={18} aria-hidden="true" />
                ) : (
                  <Eye size={18} aria-hidden="true" />
                )}
              </button>
            </div>
            {passwordError && (
              <p id="login-password-error" className="rs-login-error">
                {passwordError}
              </p>
            )}
          </div>

          <div className="rs-login-options">
            <label className="rs-login-checkbox-label">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rs-login-checkbox"
                disabled={isLoading}
              />
              <span>Keep me logged in</span>
            </label>

            <button
              type="button"
              onClick={handleOpenReset}
              className="rs-login-forgot-link"
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
            >
              Forgot Password
            </button>
          </div>
        </>
      )}

      {/* Continue CTA */}
      <button
        type="submit"
        disabled={isLoading}
        className="rs-login-submit-btn"
        aria-label="Continue"
      >
        {isLoading ? (
          <span className="rs-login-submit-loading">
            <span className="rs-login-spinner" aria-hidden="true" />
            <span>Signing in...</span>
          </span>
        ) : (
          'Continue'
        )}
      </button>

      {/* Stacked links: Sign up on line 1, Forgot Password on line 2 */}
      <div
        className="rs-login-register-prompt"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '10px',
        }}
      >
        <div>
          <span>Don&apos;t have an account? </span>
          <Link href="/free-trial" replace className="rs-login-create-link">
            Sign up
          </Link>
        </div>
        {!showPasswordField && (
          <button
            type="button"
            onClick={handleOpenReset}
            className="rs-login-forgot-link"
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
          >
            Forgot Password
          </button>
        )}
      </div>
    </form>
  );
}
