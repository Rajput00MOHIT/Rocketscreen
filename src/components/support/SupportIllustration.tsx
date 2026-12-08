import React from 'react';
import Image from 'next/image';
import helpIllustrationImg from '@/assets/support portal/Help.png';

export function SupportIllustration() {
  return (
    <div className="help-categories-visual-col">
      <Image
        src={helpIllustrationImg}
        alt="Customer support headset with pink chat bubble, satisfaction rating, and analytics icons"
        sizes="(max-width: 768px) 90vw, 480px"
        className="help-categories-illustration"
      />
    </div>
  );
}
