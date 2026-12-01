'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Eye, EyeOff } from 'lucide-react';
import { ROUTES } from '@/lib/constants/routes';

export interface LoginFormProps {
  onSuccess?: () => void;
  onNotification?: (message: string, isError?: boolean) => void;
}

export function LoginForm({ onSuccess, onNotification }: LoginFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [generalError, setGeneralError] = useState<string | null>(null);

  const validate = () => {
    let valid = true;
    setEmailError(null);
    setPasswordError(null);
    setGeneralError(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setEmailError('Email is required');
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setEmailError('Please enter a valid email address');
      valid = false;
    }

    if (!password) {
      setPasswordError('Password is required');
      valid = false;
    } else if (password.length < 6) {
      setPasswordError('Password must be at least 6 characters');
      valid = false;
    }

    return valid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading) return;

    if (!validate()) return;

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

      if (res.ok) {
        onNotification?.('Login successful! Redirecting...', false);
        onSuccess?.();
        // Redirect to authenticated app dashboard
        window.location.href = ROUTES.app.dashboard;
      } else {
        const data = await res.json().catch(() => null);
        const msg = data?.message || 'Invalid email or password.';
        setGeneralError(msg);
        onNotification?.(msg, true);
      }
    } catch {
      // Handle network or unconfigured API gracefully
      const msg = 'Authentication server is currently unavailable. Please verify your connection or try again shortly.';
      setGeneralError(msg);
      onNotification?.(msg, true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="rs-login-form">
      {/* General Alert */}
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
            placeholder="Enter your email"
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

      {/* Password Field */}
      <div className="rs-login-field">
        <label htmlFor="login-password" className="rs-login-label">
          Password <span className="rs-login-required">*</span>
        </label>
        <div className="rs-login-input-wrapper">
          <input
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

      {/* Remember Me & Forgot Password Row */}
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

        <Link href="#forgot-password" className="rs-login-forgot-link">
          Forgot password?
        </Link>
      </div>

      {/* Primary Sign In Button */}
      <button
        type="submit"
        disabled={isLoading}
        className="rs-login-submit-btn"
        aria-label="Sign in"
      >
        {isLoading ? (
          <span className="rs-login-submit-loading">
            <span className="rs-login-spinner" aria-hidden="true" />
            <span>Signing in...</span>
          </span>
        ) : (
          'Sign in'
        )}
      </button>

      {/* Account Registration Link */}
      <div className="rs-login-register-prompt">
        <span>Don't have an account? </span>
        <Link href="/free-trial" className="rs-login-create-link">
          Create account
        </Link>
      </div>
    </form>
  );
}
