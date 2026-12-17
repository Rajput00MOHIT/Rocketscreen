import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  getIntegrationRoute,
  isSupportedIntegrationSlug,
} from '@/lib/integrations';
import type { IntegrationAppItem } from '../types/integrations';

export interface IntegrationCardProps {
  app: IntegrationAppItem;
}

export function IntegrationCard({ app }: IntegrationCardProps) {
  const cardContent = (
    <>
      {app.tier === 'PRO' && (
        <span className="pi-card-ribbon" aria-label="Pro integration">
          PRO
        </span>
      )}

      <div className="pi-card-logo-area">
        <Image
          src={app.logo}
          alt={`${app.name} logo`}
          className="pi-card-logo-img"
        />
      </div>

      <div className="pi-card-body">
        <span className="pi-card-category">{app.category}</span>
        <h3 className="pi-card-title">{app.name}</h3>
        <p className="pi-card-desc">{app.description}</p>
      </div>
    </>
  );

  if (isSupportedIntegrationSlug(app.slug)) {
    return (
      <Link
        href={getIntegrationRoute(app.slug)}
        className="pi-card pi-card--link"
        aria-label={`${app.name} integration`}
      >
        {cardContent}
      </Link>
    );
  }

  return (
    <article className="pi-card" aria-label={app.name}>
      {cardContent}
    </article>
  );
}
