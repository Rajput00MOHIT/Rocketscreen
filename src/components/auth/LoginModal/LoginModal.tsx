'use client';

import React, { useEffect, useState, useCallback } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { X } from 'lucide-react';
import logoSvg from '@/assets/brand/logo/rocketscreens-logo.webp';
import { LoginForm } from './LoginForm';
import { SocialLogin } from './SocialLogin';
import './login-modal.css';

export interface LoginModalProps {
  isOpen?: boolean;
  onClose?: () => void;
  onSuccess?: () => void;
  className?: string;
}

export function LoginModal({
  isOpen = true,
  onClose,
  onSuccess,
  className = '',
}: LoginModalProps) {
  const router = useRouter();
  const [toast, setToast] = useState<{ message: string; isError?: boolean } | null>(null);
  const [isResetMode, setIsResetMode] = useState(false);

  const handleClose = useCallback(() => {
    if (onClose) {
      onClose();
    } else {
      // Default to navigating back or home
      if (window.history.length > 1) {
        router.back();
      } else {
        router.push('/');
      }
    }
  }, [onClose, router]);

  // Lock body scroll when modal is active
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

  // Handle Escape key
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
        className="rs-login-modal"
        role="dialog"
        aria-modal="true"
        aria-label="RocketScreens Sign In"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          className="rs-login-close-btn"
          aria-label="Close sign in dialog"
        >
          <X size={18} aria-hidden="true" />
        </button>

        {/* Floating Notification Toast */}
        {toast && (
          <div
            className={`rs-login-toast ${toast.isError ? 'is-error' : 'is-info'}`}
            role="status"
            aria-live="polite"
          >
            {toast.message}
          </div>
        )}

        {/* Brand Logo Header */}
        <div className="rs-login-header">
          <Image
            src={logoSvg}
            alt="RocketScreens"
            priority
            className="rs-login-logo"
            width={215}
            height={43}
          />
        </div>

        {/* Credentials / Reset Password Form */}
        <LoginForm
          onSuccess={onSuccess}
          onNotification={showToast}
          isResetMode={isResetMode}
          onResetModeChange={setIsResetMode}
        />

        {/* Social Authentication (hidden during Reset Password) */}
        {!isResetMode && <SocialLogin onNotification={showToast} />}
      </div>
    </div>
  );
}
