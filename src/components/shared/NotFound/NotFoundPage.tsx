import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import pastelCloudBg from '@/assets/Hero/Pastel cloud background.png';
import { ROUTES } from '@/lib/constants/routes';
import styles from './NotFoundPage.module.css';

export interface NotFoundPageProps {
  className?: string;
}

export function NotFoundPage({ className = '' }: NotFoundPageProps) {
  return (
    <main
      id="main-content"
      className={[styles.wrapper, className].filter(Boolean).join(' ')}
    >
      {/* Pastel Cloud Atmospheric Background */}
      <div className={styles.backgroundLayer} aria-hidden="true">
        <Image
          src={pastelCloudBg}
          alt=""
          fill
          priority
          sizes="100vw"
          className={styles.backgroundImage}
        />
        <div className={styles.backgroundFade} />
      </div>

      {/* Centered Content */}
      <div className={styles.container}>
        {/* Browser Window 404 Illustration */}
        <section
          className={styles.browserWindow}
          aria-label="404 Signal Not Found"
        >
          <div className={styles.browserHeader} aria-hidden="true">
            <span className={`${styles.dot} ${styles.dotRed}`} />
            <span className={`${styles.dot} ${styles.dotYellow}`} />
            <span className={`${styles.dot} ${styles.dotGreen}`} />
          </div>

          <div className={styles.browserBody}>
            <div className={styles.code404}>404</div>
            <p className={styles.signalSubtitle}>Signal Not Found</p>
          </div>
        </section>

        {/* Main Error Heading */}
        <h1 className={styles.heading}>
          Look like this screen has gone off the grid
        </h1>

        {/* Supporting Description */}
        <p className={styles.description}>
          We searched every channel, checked every player, and scanned every
          display. But this page isn&apos;t broadcasting anymore
        </p>

        {/* Back to Homepage CTA */}
        <div className={styles.ctaWrapper}>
          <Link href={ROUTES.marketing.home} className={styles.ctaButton}>
            Back to Homepage
          </Link>
        </div>
      </div>
    </main>
  );
}
