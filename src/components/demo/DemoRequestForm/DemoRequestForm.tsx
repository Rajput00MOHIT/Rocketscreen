'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { CheckCircle2 } from 'lucide-react';
import logoSvg from '@/assets/brand/logo/rocketscreens-logo.svg';
import { env } from '@/lib/config';
import { PreferredTimePicker } from './PreferredTimePicker';
import './demo-request-form.css';

export interface DemoRequestFormProps {
  className?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function DemoRequestForm({ className = '' }: DemoRequestFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredTime, setPreferredTime] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const [nameError, setNameError] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [preferredTimeError, setPreferredTimeError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateForm = (): boolean => {
    let valid = true;

    if (!name.trim()) {
      setNameError('Name is required.');
      valid = false;
    } else {
      setNameError(null);
    }

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setEmailError('Email is required.');
      valid = false;
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      setEmailError('Please enter a valid email address.');
      valid = false;
    } else {
      setEmailError(null);
    }

    if (!phone.trim()) {
      setPhoneError('Phone number is required.');
      valid = false;
    } else {
      setPhoneError(null);
    }

    if (!preferredTime.trim()) {
      setPreferredTimeError('Preferred time is required.');
      valid = false;
    } else {
      setPreferredTimeError(null);
    }

    return valid;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isLoading) return;

    setSubmitError(null);
    if (!validateForm()) return;

    setIsLoading(true);

    try {
      const endpoint = `${env.apiBaseUrl.replace(/\/$/, '')}/demo`;
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          preferredTime: preferredTime.trim(),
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
    setName('');
    setEmail('');
    setPhone('');
    setPreferredTime('');
    setNameError(null);
    setEmailError(null);
    setPhoneError(null);
    setPreferredTimeError(null);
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
            Thanks, <strong>{name.trim()}</strong> — we&apos;ve received your request for{' '}
            <strong>{email.trim()}</strong>. We&apos;ll email you to confirm a time within one
            business day.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="demo-form-reset-btn"
          >
            Submit another request
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="demo-form">
          {submitError && (
            <div className="demo-form-alert" role="alert">
              {submitError}
            </div>
          )}

          {/* Name Field */}
          <div className="demo-form-field">
            <label htmlFor="demo-name" className="demo-form-label">
              Name <span className="demo-form-required">*</span>
            </label>
            <input
              id="demo-name"
              name="name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (nameError) setNameError(null);
              }}
              placeholder="Enter your name"
              autoComplete="name"
              required
              disabled={isLoading}
              aria-invalid={Boolean(nameError)}
              aria-describedby={nameError ? 'demo-name-error' : undefined}
              className={`demo-form-input ${nameError ? 'has-error' : ''}`}
            />
            {nameError && (
              <p id="demo-name-error" className="demo-form-error" role="alert">
                {nameError}
              </p>
            )}
          </div>

          {/* Email Field */}
          <div className="demo-form-field">
            <label htmlFor="demo-email" className="demo-form-label">
              Work email <span className="demo-form-required">*</span>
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

          {/* Phone Number Field */}
          <div className="demo-form-field">
            <label htmlFor="demo-phone" className="demo-form-label">
              Phone number <span className="demo-form-required">*</span>
            </label>
            <input
              id="demo-phone"
              name="phone"
              type="tel"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (phoneError) setPhoneError(null);
              }}
              placeholder="Enter your phone number"
              autoComplete="tel"
              required
              disabled={isLoading}
              aria-invalid={Boolean(phoneError)}
              aria-describedby={phoneError ? 'demo-phone-error' : undefined}
              className={`demo-form-input ${phoneError ? 'has-error' : ''}`}
            />
            {phoneError && (
              <p id="demo-phone-error" className="demo-form-error" role="alert">
                {phoneError}
              </p>
            )}
          </div>

          {/* Preferred Time Field */}
          <div className="demo-form-field">
            <label htmlFor="demo-preferred-time" className="demo-form-label">
              Preferred time <span className="demo-form-required">*</span>
            </label>
            <PreferredTimePicker
              id="demo-preferred-time"
              value={preferredTime}
              onChange={(val) => {
                setPreferredTime(val);
                if (preferredTimeError) setPreferredTimeError(null);
              }}
              disabled={isLoading}
              hasError={Boolean(preferredTimeError)}
              describedBy={preferredTimeError ? 'demo-preferred-time-error' : undefined}
            />
            {preferredTimeError && (
              <p id="demo-preferred-time-error" className="demo-form-error" role="alert">
                {preferredTimeError}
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
              'Request my demo'
            )}
          </button>
        </form>
      )}
    </div>
  );
}
