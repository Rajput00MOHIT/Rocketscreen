import React from 'react';
import {
  PLATFORM_CAPABILITIES_DATA,
  PlatformCapabilityItem,
} from './platform-capabilities-data';
import './platform-capabilities.css';

export interface PlatformCapabilitiesProps {
  items?: readonly PlatformCapabilityItem[];
  className?: string;
}

export function PlatformCapabilities({
  items = PLATFORM_CAPABILITIES_DATA,
  className = '',
}: PlatformCapabilitiesProps) {
  return (
    <section
      aria-labelledby="about-capabilities-heading"
      className={['about-capabilities-section', className]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="about-capabilities-container">
        {/* Section Heading */}
        <div className="about-capabilities-header">
          <h2
            id="about-capabilities-heading"
            className="about-capabilities-heading"
          >
            <span className="about-capabilities-heading-line">
              One Platform. Endless
            </span>{' '}
            <span className="about-capabilities-heading-line">
              Screen Possibilities
            </span>
          </h2>
        </div>

        {/* Four Horizontal Feature Rows */}
        <ul className="about-capabilities-list">
          {items.map((item) => (
            <li key={item.id} className="about-capabilities-row">
              <h3 className="about-capabilities-title">{item.title}</h3>
              <p className="about-capabilities-description">
                {item.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
