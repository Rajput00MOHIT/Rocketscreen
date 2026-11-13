'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Container } from '@/components/ui';
import './business-apps-categories.css';

export interface BusinessAppCategoryItem {
  id: string;
  title: string;
  titleLine1?: string;
  titleLine2?: string;
  icon: React.ReactNode;
}

export interface BusinessAppsCategoriesProps {
  /** Optional headline line 1 override */
  headingLine1?: string;
  /** Optional headline line 2 override */
  headingLine2?: string;
  /** Optional custom category items */
  items?: BusinessAppCategoryItem[];
  /** Optional additional class name */
  className?: string;
}

const DEFAULT_CATEGORY_ITEMS: BusinessAppCategoryItem[] = [
  {
    id: 'business-intelligence',
    title: 'Business Intelligence & Analytics',
    titleLine1: 'Business Intelligence',
    titleLine2: '& Analytics',
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        fill="none"
        className="business-apps-icon"
        aria-hidden="true"
      >
        <path
          d="M20.668 8C20.668 6.75733 20.668 6.136 20.4653 5.64667C20.3313 5.32291 20.1348 5.02874 19.887 4.78096C19.6392 4.53319 19.3451 4.33668 19.0213 4.20267C18.532 4 17.9106 4 16.668 4H15.3346C14.092 4 13.4706 4 12.9813 4.20267C12.6575 4.33668 12.3634 4.53319 12.1156 4.78096C11.8678 5.02874 11.6713 5.32291 11.5373 5.64667C11.3346 6.136 11.3346 6.75733 11.3346 8M24.644 8.66667C26.54 8.66667 27.488 8.66667 28.1666 9.128C28.4453 9.316 28.6853 9.556 28.8733 9.83467C29.3346 10.5133 29.3346 11.4613 29.3346 13.36C29.3346 14.7333 29.3346 15.4213 29.0493 15.9867C28.9314 16.221 28.7795 16.4367 28.5986 16.6267C28.1613 17.0853 27.5146 17.3173 26.22 17.7787L20.8706 19.6893C20.4373 19.844 20.22 19.9213 19.9946 19.9613C19.7765 20.0001 19.5533 20 19.1205 20L19.0773 20H12.9253C12.464 20 12.2333 20 12.008 19.96C11.7826 19.9215 11.5677 19.8449 11.1392 19.6919L11.132 19.6893L5.78264 17.7787C4.4893 17.3173 3.8413 17.0853 3.40397 16.6267C3.22308 16.4367 3.07123 16.221 2.9533 15.9867C2.66797 15.4213 2.66797 14.7333 2.66797 13.36C2.66797 11.4613 2.66797 10.5133 3.1293 9.83467C3.31822 9.55668 3.55798 9.31692 3.83597 9.128C4.51464 8.66667 5.46264 8.66667 7.35864 8.66667H24.644Z"
          stroke="black"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M28 17.332V19.9987C28 23.7694 28 25.656 26.828 26.8267C25.6573 27.9987 23.7707 27.9987 20 27.9987H12C8.22933 27.9987 6.34267 27.9987 5.172 26.8267C4 25.656 4 23.7694 4 19.9987V17.332"
          stroke="black"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16 20V22.6667"
          stroke="black"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: 'project-management',
    title: 'Project Management Tools',
    titleLine1: 'Project',
    titleLine2: 'Management Tools',
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        fill="none"
        className="business-apps-icon"
        aria-hidden="true"
      >
        <path
          d="M3.33203 15.9987C3.33203 10.028 3.33203 7.04136 5.1867 5.1867C7.04136 3.33203 10.0267 3.33203 15.9987 3.33203C21.9694 3.33203 24.956 3.33203 26.8107 5.1867C28.6654 7.04136 28.6654 10.0267 28.6654 15.9987C28.6654 21.9694 28.6654 24.956 26.8107 26.8107C24.956 28.6654 21.9707 28.6654 15.9987 28.6654C10.028 28.6654 7.04136 28.6654 5.1867 26.8107C3.33203 24.956 3.33203 21.9707 3.33203 15.9987Z"
          stroke="black"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M8 10.6667C8 9.40933 8 8.78133 8.39067 8.39067C8.78133 8 9.40933 8 10.6667 8H11.3333C12.5907 8 13.2187 8 13.6093 8.39067C14 8.78133 14 9.40933 14 10.6667V20C14 21.2573 14 21.8853 13.6093 22.276C13.2187 22.6667 12.5907 22.6667 11.3333 22.6667H10.6667C9.40933 22.6667 8.78133 22.6667 8.39067 22.276C8 21.8853 8 21.2573 8 20V10.6667ZM18 10.6667C18 9.40933 18 8.78133 18.3907 8.39067C18.7813 8 19.4093 8 20.6667 8H21.3333C22.5907 8 23.2187 8 23.6093 8.39067C24 8.78133 24 9.40933 24 10.6667V13.3333C24 14.5907 24 15.2187 23.6093 15.6093C23.2187 16 22.5907 16 21.3333 16H20.6667C19.4093 16 18.7813 16 18.3907 15.6093C18 15.2187 18 14.5907 18 13.3333V10.6667Z"
          stroke="black"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
  {
    id: 'crm-sales',
    title: 'CRM & Sales Platforms',
    titleLine1: 'CRM & Sales',
    titleLine2: 'Platforms',
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        fill="none"
        className="business-apps-icon"
        aria-hidden="true"
      >
        <path
          d="M30 6V4H27V2H25V4H24C22.897 4 22 4.898 22 6V8C22 9.103 22.897 10 24 10H28V12H22V14H25V16H27V14H28C29.103 14 30 13.103 30 12V10C30 8.898 29.103 8 28 8H24V6H30ZM24 20V22H26.586L23 25.586L20.708 23.293C20.5208 23.1057 20.2668 23.0003 20.002 23H20C19.7352 23.0003 19.4812 23.1057 19.294 23.293L14 28.586L15.414 30L20.001 25.414L22.293 27.707C22.4805 27.8945 22.7348 27.9998 23 27.9998C23.2652 27.9998 23.5195 27.8945 23.707 27.707L28 23.414V26H30V20H24ZM4 30H2V25C2 21.14 5.14 18 9 18H15C16.989 18 18.89 18.85 20.217 20.333L18.727 21.667C18.258 21.1426 17.6836 20.723 17.0414 20.4358C16.3992 20.1485 15.7035 20 15 20H9C6.243 20 4 22.243 4 25V30ZM12 16C13.8565 16 15.637 15.2625 16.9497 13.9497C18.2625 12.637 19 10.8565 19 9C19 7.14348 18.2625 5.36301 16.9497 4.05025C15.637 2.7375 13.8565 2 12 2C10.1435 2 8.36301 2.7375 7.05025 4.05025C5.7375 5.36301 5 7.14348 5 9C5 10.8565 5.7375 12.637 7.05025 13.9497C8.36301 15.2625 10.1435 16 12 16ZM12 4C13.3261 4 14.5979 4.52678 15.5355 5.46447C16.4732 6.40215 17 7.67392 17 9C17 10.3261 16.4732 11.5979 15.5355 12.5355C14.5979 13.4732 13.3261 14 12 14C10.6739 14 9.40215 13.4732 8.46447 12.5355C7.52678 11.5979 7 10.3261 7 9C7 7.67392 7.52678 6.40215 8.46447 5.46447C9.40215 4.52678 10.6739 4 12 4Z"
          fill="black"
        />
      </svg>
    ),
  },
  {
    id: 'productivity-collaboration',
    title: 'Productivity & Collaboration Apps',
    titleLine1: 'Productivity &',
    titleLine2: 'Collaboration Apps',
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        fill="none"
        className="business-apps-icon"
        aria-hidden="true"
      >
        <path
          d="M16 17V25H6V17H16ZM16 15H6C5.46957 15 4.96086 15.2107 4.58579 15.5858C4.21071 15.9609 4 16.4696 4 17V25C4 25.5304 4.21071 26.0391 4.58579 26.4142C4.96086 26.7893 5.46957 27 6 27H16C16.5304 27 17.0391 26.7893 17.4142 26.4142C17.7893 26.0391 18 25.5304 18 25V17C18 16.4696 17.7893 15.9609 17.4142 15.5858C17.0391 15.2107 16.5304 15 16 15ZM27 6V11H17V6H27ZM27 4H17C16.4696 4 15.9609 4.21071 15.5858 4.58579C15.2107 4.96086 15 5.46957 15 6V11C15 11.5304 15.2107 12.0391 15.5858 12.4142C15.9609 12.7893 16.4696 13 17 13H27C27.5304 13 28.0391 12.7893 28.4142 12.4142C28.7893 12.0391 29 11.5304 29 11V6C29 5.46957 28.7893 4.96086 28.4142 4.58579C28.0391 4.21071 27.5304 4 27 4ZM27 17V22H22V17H27ZM27 15H22C21.4696 15 20.9609 15.2107 20.5858 15.5858C20.2107 15.9609 20 16.4696 20 17V22C20 22.5304 20.2107 23.0391 20.5858 23.4142C20.9609 23.7893 21.4696 24 22 24H27C27.5304 24 28.0391 23.7893 28.4142 23.4142C28.7893 23.0391 29 22.5304 29 22V17C29 16.4696 28.7893 15.9609 28.4142 15.5858C28.0391 15.2107 27.5304 15 27 15ZM11 6V11H6V6H11ZM11 4H6C5.46957 4 4.96086 4.21071 4.58579 4.58579C4.21071 4.96086 4 5.46957 4 6V11C4 11.5304 4.21071 12.0391 4.58579 12.4142C4.96086 12.7893 5.46957 13 6 13H11C11.5304 13 12.0391 12.7893 12.4142 12.4142C12.7893 12.0391 13 11.5304 13 11V6C13 5.46957 12.7893 4.96086 12.4142 4.58579C12.0391 4.21071 11.5304 4 11 4Z"
          fill="black"
        />
      </svg>
    ),
  },
];

export function BusinessAppsCategories({
  headingLine1 = 'All Your Business Apps.',
  headingLine2 = 'One Screen.',
  items = DEFAULT_CATEGORY_ITEMS,
  className = '',
}: BusinessAppsCategoriesProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    // Respect reduced motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      setIsVisible(true);
      return;
    }

    // Immediate check if element is near/in viewport
    const rect = element.getBoundingClientRect();
    if (rect.top < window.innerHeight * 1.25) {
      setIsVisible(true);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.1,
        rootMargin: '100px 0px 0px 0px',
      }
    );

    observer.observe(element);

    const fallbackTimer = setTimeout(() => {
      setIsVisible(true);
    }, 400);

    return () => {
      observer.disconnect();
      clearTimeout(fallbackTimer);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="All Your Business Apps. One Screen."
      className={`business-apps-section ${isVisible ? 'is-visible' : ''} ${className}`.trim()}
      id="business-apps"
    >
      <Container size="xl">
        {/* Section Heading */}
        <h2 className="business-apps-heading">
          <span className="business-apps-heading-line">{headingLine1}</span>
          <span className="business-apps-heading-line">{headingLine2}</span>
        </h2>

        {/* 4-Column Grid */}
        <div className="business-apps-grid" role="list">
          {items.map((item, index) => (
            <article
              key={item.id}
              role="listitem"
              className="business-apps-card"
              style={{ '--card-index': index } as React.CSSProperties}
            >
              {/* Icon Container with very light pink background */}
              <div className="business-apps-icon-box" aria-hidden="true">
                {item.icon}
              </div>

              {/* Card Title */}
              <h3 className="business-apps-card-title">
                {item.titleLine1 && item.titleLine2 ? (
                  <>
                    <span className="block">{item.titleLine1}</span>
                    <span className="block">{item.titleLine2}</span>
                  </>
                ) : (
                  item.title
                )}
              </h3>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

