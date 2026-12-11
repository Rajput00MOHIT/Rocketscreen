'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Clock } from 'lucide-react';

export interface PreferredTimePickerProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  hasError?: boolean;
  describedBy?: string;
}

const HOURS = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'] as const;
const MINUTES = ['00', '05', '10', '15', '20', '25', '30', '35', '40', '45', '50', '55'] as const;
const PERIODS = ['AM', 'PM'] as const;

function parseTime(value: string) {
  const match = /^(\d{2}):(\d{2})\s?(AM|PM)$/i.exec(value.trim());
  if (!match) {
    return { hour: '04', minute: '00', period: 'PM' as 'AM' | 'PM' };
  }
  return {
    hour: match[1],
    minute: match[2],
    period: match[3].toUpperCase() as 'AM' | 'PM',
  };
}

export function PreferredTimePicker({
  id,
  value,
  onChange,
  disabled = false,
  hasError = false,
  describedBy,
}: PreferredTimePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const parsed = parseTime(value);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const updatePart = (next: Partial<{ hour: string; minute: string; period: 'AM' | 'PM' }>) => {
    const updated = {
      hour: next.hour ?? parsed.hour,
      minute: next.minute ?? parsed.minute,
      period: next.period ?? parsed.period,
    };
    onChange(`${updated.hour}:${updated.minute} ${updated.period}`);
  };

  return (
    <div ref={wrapperRef} className="demo-time-wrapper">
      <button
        type="button"
        id={id}
        disabled={disabled}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-invalid={hasError}
        aria-describedby={describedBy}
        onClick={() => setIsOpen((prev) => !prev)}
        className={`demo-form-input demo-time-trigger ${!value ? 'is-placeholder' : ''} ${
          isOpen ? 'is-open' : ''
        } ${hasError ? 'has-error' : ''}`}
      >
        <span>{value || 'Select preferred time'}</span>
        <Clock size={16} strokeWidth={1.8} className="demo-time-icon" aria-hidden="true" />
      </button>

      {isOpen && (
        <div
          role="dialog"
          aria-label="Choose preferred time"
          className="demo-time-popover"
        >
          <div className="demo-time-headers" aria-hidden="true">
            <span>Hr</span>
            <span>Min</span>
            <span>AM/PM</span>
          </div>

          <div className="demo-time-columns">
            <div className="demo-time-col" role="listbox" aria-label="Hour">
              {HOURS.map((hr) => {
                const selected = value ? parsed.hour === hr : hr === '04';
                return (
                  <button
                    key={hr}
                    type="button"
                    role="option"
                    aria-selected={selected}
                    onClick={() => updatePart({ hour: hr })}
                    className={`demo-time-cell ${selected ? 'is-selected' : ''}`}
                  >
                    {hr}
                  </button>
                );
              })}
            </div>

            <div className="demo-time-col" role="listbox" aria-label="Minute">
              {MINUTES.map((min) => {
                const selected = value ? parsed.minute === min : min === '00';
                return (
                  <button
                    key={min}
                    type="button"
                    role="option"
                    aria-selected={selected}
                    onClick={() => updatePart({ minute: min })}
                    className={`demo-time-cell ${selected ? 'is-selected' : ''}`}
                  >
                    {min}
                  </button>
                );
              })}
            </div>

            <div className="demo-time-col demo-time-col--period" role="listbox" aria-label="AM or PM">
              {PERIODS.map((p) => {
                const selected = value ? parsed.period === p : p === 'PM';
                return (
                  <button
                    key={p}
                    type="button"
                    role="option"
                    aria-selected={selected}
                    onClick={() => updatePart({ period: p })}
                    className={`demo-time-cell ${selected ? 'is-selected' : ''}`}
                  >
                    {p}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="demo-time-footer">
            <button
              type="button"
              onClick={() => {
                onChange('');
                setIsOpen(false);
              }}
              className="demo-time-clear-btn"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => {
                if (!value) {
                  onChange(`${parsed.hour}:${parsed.minute} ${parsed.period}`);
                }
                setIsOpen(false);
              }}
              className="demo-time-done-btn"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
