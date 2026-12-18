'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { NavItem } from '@/lib/constants/navigation';
import { ROUTES } from '@/lib/constants/routes';
import {
  PRODUCT_MEGA_MENU_CARDS,
  RESOURCES_MEGA_MENU_CARDS,
} from '@/lib/constants/productMegaMenu';
import { Icon } from '@/components/ui';
import { ProductMegaMenuImpact } from './ProductMegaMenuImpact';
import './navbar.css';

export interface ProductDropdownProps {
  item: NavItem;
  onItemClick?: () => void;
}

export function ProductDropdown({ item, onItemClick }: ProductDropdownProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isPinned, setIsPinned] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const isOpen = isHovered || isPinned;

  const isResourcesMenu = item.href === ROUTES.marketing.resources;
  const megaCards = isResourcesMenu
    ? RESOURCES_MEGA_MENU_CARDS
    : PRODUCT_MEGA_MENU_CARDS;
  const megaHeading = isResourcesMenu ? 'Resources' : 'Products';

  const isActive =
    pathname === item.href ||
    (item.dropdownItems &&
      item.dropdownItems.some((sub) => pathname === sub.href)) ||
    megaCards.some((card) => pathname === card.href);

  // Close on outside click (including clicking another nav item)
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsPinned(false);
        setIsHovered(false);
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsPinned(false);
        setIsHovered(false);
      }
    }
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleClose = () => {
    setIsPinned(false);
    setIsHovered(false);
    onItemClick?.();
  };

  const handleArrowClick = () => {
    setIsPinned((prev) => !prev);
    setIsHovered(false);
  };

  return (
    <div
      ref={dropdownRef}
      className="rs-nav-dropdown-wrapper"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="rs-nav-link-group">
        <Link
          href={item.href}
          onClick={handleClose}
          className={`rs-nav-link ${isActive ? 'is-active' : ''}`}
          aria-current={isActive ? 'page' : undefined}
        >
          <span>{item.label}</span>
        </Link>
        <button
          type="button"
          onClick={handleArrowClick}
          className={`rs-nav-chevron-btn ${isOpen ? 'is-open' : ''}`}
          aria-expanded={isOpen}
          aria-haspopup="true"
          aria-label={`${item.label} menu`}
        >
          <Icon
            name="ChevronDown"
            size={14}
            className="rs-nav-chevron"
            aria-hidden="true"
          />
        </button>
      </div>

      {isOpen && (
        <div
          className={`rs-mega-menu ${isResourcesMenu ? 'rs-mega-menu--resources' : ''}`}
          role="menu"
          aria-label={`${item.label} mega menu`}
        >
          <div className="rs-mega-products">
            <h2 className="rs-mega-heading">{megaHeading}</h2>

            <div
              className={`rs-mega-cards-grid ${isResourcesMenu ? 'rs-mega-cards-grid--cols-3' : ''}`}
            >
              {megaCards.map((card) => {
                const isCardActive = pathname === card.href;
                return (
                  <Link
                    key={card.id}
                    href={card.href}
                    role="menuitem"
                    onClick={handleClose}
                    className={`rs-mega-card ${isCardActive ? 'is-active' : ''}`}
                    aria-current={isCardActive ? 'page' : undefined}
                  >
                    <div className="rs-mega-card-media">
                      <Image
                        src={card.image}
                        alt={card.imageAlt}
                        sizes={isResourcesMenu ? '280px' : '210px'}
                        className="rs-mega-card-img"
                      />
                    </div>

                    <div className="rs-mega-card-body">
                      <h3 className="rs-mega-card-title">{card.title}</h3>
                      <p className="rs-mega-card-desc">{card.description}</p>
                      <span className="rs-mega-card-cta">
                        <span>{card.ctaLabel}</span>
                        <Icon
                          name="ArrowRight"
                          size={14}
                          className="rs-mega-card-arrow"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          <ProductMegaMenuImpact />
        </div>
      )}
    </div>
  );
}
