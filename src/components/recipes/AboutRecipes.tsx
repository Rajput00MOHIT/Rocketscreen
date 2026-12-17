import React from 'react';
import Image from 'next/image';
import { Container } from '@/components/ui';
import { ABOUT_RECIPES_DATA } from '@/data/recipes';
import './about-recipes.css';

export function AboutRecipes() {
  return (
    <section
      aria-label="About Recipes"
      data-section-slot="about-recipes"
      className="about-recipes-section"
    >
      <Container size="xl">
        <div className="about-recipes-inner">
          <header className="about-recipes-header">
            <h2 className="about-recipes-title">
              {ABOUT_RECIPES_DATA.sectionHeading}
            </h2>
          </header>

          <div className="about-recipes-grid">
            <div className="about-recipes-content">
              <h3 className="about-recipes-subheading">
                <span className="about-recipes-subheading-line">
                  {ABOUT_RECIPES_DATA.headingLines[0]}
                </span>
                <span className="about-recipes-subheading-line">
                  {ABOUT_RECIPES_DATA.headingLines[1]}
                </span>
              </h3>

              <p className="about-recipes-description">
                {ABOUT_RECIPES_DATA.description}
              </p>

              <hr className="about-recipes-divider" aria-hidden="true" />
            </div>

            <div className="about-recipes-media">
              <Image
                src={ABOUT_RECIPES_DATA.image}
                alt={ABOUT_RECIPES_DATA.imageAlt}
                sizes="(max-width: 767px) 94vw, (max-width: 1024px) 52vw, 680px"
                className="about-recipes-img"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
