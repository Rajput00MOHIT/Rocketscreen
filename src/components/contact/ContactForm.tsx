'use client';

import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { env } from '@/lib/config';
import { PreferredTimePicker } from '@/components/demo/DemoRequestForm/PreferredTimePicker';
import '@/components/demo/DemoRequestForm/demo-request-form.css';
import './contact-form.css';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [preferredTime, setPreferredTime] = useState('');
  const [message, setMessage] = useState('');

  const [isLoading, setIsLoading] = useState(false);
  const [firstNameError, setFirstNameError] = useState<string | null>(null);
  const [lastNameError, setLastNameError] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateForm = (): boolean => {
    let valid = true;

    if (!firstName.trim()) {
      setFirstNameError('First name is required.');
      valid = false;
    } else {
      setFirstNameError(null);
    }

    if (!lastName.trim()) {
      setLastNameError('Last name is required.');
      valid = false;
    } else {
      setLastNameError(null);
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

    return valid;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isLoading) return;

    setSubmitError(null);
    if (!validateForm()) return;

    setIsLoading(true);

    try {
      const endpoint = `${env.apiBaseUrl.replace(/\/$/, '')}/contact`;
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          company: company.trim(),
          preferredTime: preferredTime.trim(),
          message: message.trim(),
        }),
      });

      if (response.ok) {
        setIsSubmitted(true);
      } else {
        const data = await response.json().catch(() => null);
        setSubmitError(
          data?.message || 'Unable to send your message right now. Please try again.'
        );
      }
    } catch {
      setSubmitError(
        'Contact service is currently unavailable. Please verify your connection or contact info@rocketscreens.com.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setFirstName('');
    setLastName('');
    setEmail('');
    setPhone('');
    setCompany('');
    setPreferredTime('');
    setMessage('');
    setFirstNameError(null);
    setLastNameError(null);
    setEmailError(null);
    setSubmitError(null);
    setIsSubmitted(false);
  };

  return (
    <div className="demo-form-card contact-form-card">
      {isSubmitted ? (
        <div className="demo-form-success" role="status" aria-live="polite">
          <div className="demo-form-success-icon" aria-hidden="true">
            <CheckCircle2 size={24} />
          </div>
          <h2 className="demo-form-success-title">Message Received</h2>
          <p className="demo-form-success-text">
            Thank you, <strong>{firstName.trim()}</strong>! We&apos;ve received your inquiry and
            our team will get back to you shortly.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="demo-form-reset-btn"
          >
            Send another message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="demo-form">
          <h2 className="contact-form-heading">We are here to help. Ask away!</h2>

          {submitError && (
            <div className="demo-form-alert" role="alert">
              {submitError}
            </div>
          )}

          <div className="contact-form-row">
            <div className="demo-form-field">
              <label htmlFor="contact-first-name" className="demo-form-label">
                First name <span className="demo-form-required">*</span>
              </label>
              <input
                id="contact-first-name"
                name="firstName"
                type="text"
                value={firstName}
                onChange={(e) => {
                  setFirstName(e.target.value);
                  if (firstNameError) setFirstNameError(null);
                }}
                placeholder="First name*"
                autoComplete="given-name"
                required
                disabled={isLoading}
                aria-invalid={Boolean(firstNameError)}
                aria-describedby={firstNameError ? 'contact-first-name-error' : undefined}
                className={`demo-form-input ${firstNameError ? 'has-error' : ''}`}
              />
              {firstNameError && (
                <p id="contact-first-name-error" className="demo-form-error" role="alert">
                  {firstNameError}
                </p>
              )}
            </div>

            <div className="demo-form-field">
              <label htmlFor="contact-last-name" className="demo-form-label">
                Last name <span className="demo-form-required">*</span>
              </label>
              <input
                id="contact-last-name"
                name="lastName"
                type="text"
                value={lastName}
                onChange={(e) => {
                  setLastName(e.target.value);
                  if (lastNameError) setLastNameError(null);
                }}
                placeholder="Last name*"
                autoComplete="family-name"
                required
                disabled={isLoading}
                aria-invalid={Boolean(lastNameError)}
                aria-describedby={lastNameError ? 'contact-last-name-error' : undefined}
                className={`demo-form-input ${lastNameError ? 'has-error' : ''}`}
              />
              {lastNameError && (
                <p id="contact-last-name-error" className="demo-form-error" role="alert">
                  {lastNameError}
                </p>
              )}
            </div>
          </div>

          <div className="contact-form-row">
            <div className="demo-form-field">
              <label htmlFor="contact-email" className="demo-form-label">
                Email <span className="demo-form-required">*</span>
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (emailError) setEmailError(null);
                }}
                placeholder="Email*"
                autoComplete="email"
                required
                disabled={isLoading}
                aria-invalid={Boolean(emailError)}
                aria-describedby={emailError ? 'contact-email-error' : undefined}
                className={`demo-form-input ${emailError ? 'has-error' : ''}`}
              />
              {emailError && (
                <p id="contact-email-error" className="demo-form-error" role="alert">
                  {emailError}
                </p>
              )}
            </div>

            <div className="demo-form-field">
              <label htmlFor="contact-phone" className="demo-form-label">
                Mobile phone number
              </label>
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Mobile phone number"
                autoComplete="tel"
                disabled={isLoading}
                className="demo-form-input"
              />
            </div>
          </div>

          <div className="contact-form-row">
            <div className="demo-form-field">
              <label htmlFor="contact-company" className="demo-form-label">
                Company name
              </label>
              <input
                id="contact-company"
                name="company"
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Company name"
                autoComplete="organization"
                disabled={isLoading}
                className="demo-form-input"
              />
            </div>

            <div className="demo-form-field">
              <label htmlFor="contact-preferred-time" className="demo-form-label">
                Preferred time
              </label>
              <PreferredTimePicker
                id="contact-preferred-time"
                value={preferredTime}
                onChange={setPreferredTime}
                disabled={isLoading}
              />
            </div>
          </div>

          <div className="demo-form-field">
            <label htmlFor="contact-message" className="demo-form-label">
              What can we help you with today?
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="What can we help you with today?"
              disabled={isLoading}
              className="demo-form-input contact-form-textarea"
            />
          </div>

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
