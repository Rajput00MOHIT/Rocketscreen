'use client';

import React, { useEffect, useState, useCallback } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { X } from 'lucide-react';
import logoSvg from '@/assets/brand/logo/rocketscreens-logo.webp';
import { FreeTrialForm } from './FreeTrialForm';
import { SocialLogin } from '../LoginModal/SocialLogin';
import '../LoginModal/login-modal.css';

export interface FreeTrialModalProps {
  isOpen?: boolean;
  onClose?: () => void;
  onSuccess?: () => void;
  className?: string;
}

export function FreeTrialModal({
  isOpen = true,
  onClose,
  onSuccess,
  className = '',
}: FreeTrialModalProps) {
  const router = useRouter();
  const [toast, setToast] = useState<{ message: string; isError?: boolean } | null>(null);

  const handleClose = useCallback(() => {
    if (onClose) {
      onClose();
    } else if (window.history.length > 1) {
      router.back();
    } else {
      router.push('/');
    }
  }, [onClose, router]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, handleClose]);

  const showToast = (message: string, isError = false) => {
    setToast({ message, isError });
    setTimeout(() => {
      setToast(null);
    }, 4500);
  };

  if (!isOpen) return null;

  return (
    <div
      className={['rs-login-overlay', className].filter(Boolean).join(' ')}
      onClick={handleClose}
      role="presentation"
    >
      <div
        className="rs-login-modal rs-signup-modal"
        role="dialog"
        aria-modal="true"
        aria-label="RocketScreens Free Trial Sign Up"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          className="rs-login-close-btn"
          aria-label="Close free trial dialog"
        >
          <X size={18} aria-hidden="true" />
        </button>

        {toast && (
          <div
            className={`rs-login-toast ${toast.isError ? 'is-error' : 'is-info'}`}
            role="status"
            aria-live="polite"
          >
            {toast.message}
          </div>
        )}

        <div className="rs-login-header">
          <Image
            src={logoSvg}
            alt="RocketScreens"
            priority
            width={215}
            height={42}
            className="rs-login-logo"
          />
        </div>

        <FreeTrialForm onSuccess={onSuccess} onNotification={showToast} />
        <SocialLogin onNotification={showToast} />
      </div>
    </div>
  );
}
