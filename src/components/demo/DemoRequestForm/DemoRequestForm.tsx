'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { CheckCircle2 } from 'lucide-react';
import logoSvg from '@/assets/brand/logo/rocketscreens-logo.svg';
import { env } from '@/lib/config';
import './demo-request-form.css';

export interface DemoRequestFormProps {
  className?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function DemoRequestForm({ className = '' }: DemoRequestFormProps) {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateEmail = (value: string): boolean => {
    const trimmed = value.trim();
    if (!trimmed) {
      setEmailError('Email is required.');
      return false;
    }
    if (!EMAIL_REGEX.test(trimmed)) {
      setEmailError('Please enter a valid email address.');
      return false;
    }
    setEmailError(null);
    return true;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isLoading) return;

    setSubmitError(null);
    if (!validateEmail(email)) return;

    setIsLoading(true);

    try {
      const endpoint = `${env.apiBaseUrl.replace(/\/$/, '')}/demo`;
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email.trim(),
        }),
      });

      if (response.ok) {
        setIsSubmitted(true);
      } else {
        const data = await response.json().catch(() => null);
        setSubmitError(
          data?.message || 'Unable to submit your demo request right now. Please try again.'
        );
      }
    } catch {
      setSubmitError(
        'Demo request service is currently unavailable. Please verify your connection or contact info@rocketscreens.com.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setEmail('');
    setEmailError(null);
    setSubmitError(null);
    setIsSubmitted(false);
  };

  return (
    <div className={['demo-form-card', className].filter(Boolean).join(' ')}>
      {/* RocketScreens Brand Logo */}
      <div className="demo-form-logo-wrapper">
        <Image
          src={logoSvg}
          alt="RocketScreens"
          priority
          width={180}
          height={36}
          className="demo-form-logo"
        />
      </div>

      {isSubmitted ? (
        <div className="demo-form-success" role="status" aria-live="polite">
          <div className="demo-form-success-icon" aria-hidden="true">
            <CheckCircle2 size={24} />
          </div>
          <h2 className="demo-form-success-title">Demo Request Received</h2>
          <p className="demo-form-success-text">
            Thank you! We&apos;ve received your request for <strong>{email.trim()}</strong> and
            our team will reach out shortly.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="demo-form-reset-btn"
          >
            Submit another email
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="demo-form">
          {submitError && (
            <div className="demo-form-alert" role="alert">
              {submitError}
            </div>
          )}

          {/* Email Field */}
          <div className="demo-form-field">
            <label htmlFor="demo-email" className="demo-form-label">
              Email <span className="demo-form-required">*</span>
            </label>
            <input
              id="demo-email"
              name="email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (emailError) setEmailError(null);
              }}
              placeholder="Enter your email"
              autoComplete="email"
              required
              disabled={isLoading}
              aria-invalid={Boolean(emailError)}
              aria-describedby={emailError ? 'demo-email-error' : undefined}
              className={`demo-form-input ${emailError ? 'has-error' : ''}`}
            />
            {emailError && (
              <p id="demo-email-error" className="demo-form-error" role="alert">
                {emailError}
              </p>
            )}
          </div>

          {/* Primary Submit CTA */}
          <button
            type="submit"
            disabled={isLoading}
            className="demo-form-submit-btn"
          >
            {isLoading ? (
              <span className="demo-form-submit-loading">
                <span className="demo-form-spinner" aria-hidden="true" />
                <span>Submitting...</span>
              </span>
            ) : (
              'Submit'
            )}
          </button>
        </form>
      )}
    </div>
  );
}
