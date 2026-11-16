import React from 'react';
import Link from 'next/link';
import type { IntegrationCardItem } from '../ExploreIntegrations/integration-data';
import './integration-card.css';

export type { IntegrationCardItem };

export interface IntegrationCardProps {
  item: IntegrationCardItem;
  className?: string;
}

export function IntegrationCard({ item, className = '' }: IntegrationCardProps) {
  const { name, icon, href = '#', category } = item;

  const content = (
    <>
      <div className="integration-card-icon-box" aria-hidden="true">
        {icon}
      </div>
      <h3 className="integration-card-name">{name}</h3>
    </>
  );

  const combinedClassName = ['integration-card', className].filter(Boolean).join(' ');

  if (href.startsWith('#')) {
    return (
      <a
        href={href}
        className={combinedClassName}
        aria-label={`${name} integration (${category})`}
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={combinedClassName}
      aria-label={`${name} integration (${category})`}
    >
      {content}
    </Link>
  );
}
