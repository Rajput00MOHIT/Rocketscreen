import React from 'react';
import Image from 'next/image';
import rocketscreensLogo from '@/assets/brand/logo/rocketscreens-logo.png';
import { PRODUCT_MEGA_MENU_IMPACT } from '@/lib/constants/productMegaMenu';

export function ProductMegaMenuImpact() {
  return (
    <aside
      className="rs-mega-impact"
      aria-label={PRODUCT_MEGA_MENU_IMPACT.sectionLabel}
    >
      <div className="rs-mega-impact-label">
        {PRODUCT_MEGA_MENU_IMPACT.sectionLabel}
      </div>

      <div className="rs-mega-impact-card">
        <div className="rs-mega-impact-logo">
          <Image
            src={rocketscreensLogo}
            alt="RocketScreens"
            sizes="150px"
            className="rs-mega-impact-logo-img"
          />
        </div>

        <h3 className="rs-mega-impact-heading">
          {PRODUCT_MEGA_MENU_IMPACT.heading}
        </h3>

        <p className="rs-mega-impact-desc">
          {PRODUCT_MEGA_MENU_IMPACT.description}
        </p>

        <hr className="rs-mega-impact-divider" aria-hidden="true" />

        <div className="rs-mega-impact-stats">
          {PRODUCT_MEGA_MENU_IMPACT.stats.map((stat) => (
            <div key={stat.label} className="rs-mega-impact-stat">
              <div className="rs-mega-impact-stat-value">{stat.value}</div>
              <div className="rs-mega-impact-stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
