import React from 'react';
import Image from 'next/image';
import planetImg from '@/assets/support portal/Planet.png';
import astronautImg from '@/assets/support portal/Robot.png';

export function SupportPlanetIllustration() {
  return (
    <div className="support-planet-wrap" aria-hidden="true">
      <Image
        src={planetImg}
        alt=""
        priority
        sizes="(max-width: 640px) 96px, (max-width: 1024px) 138px, 168px"
        className="support-planet-img"
      />
    </div>
  );
}

export function SupportHeroIllustrations() {
  return (
    <>
      {/* Pink Dashed Curved Flight Path layered behind the white search card */}
      <svg
        viewBox="0 0 260 104"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="support-flight-path"
        aria-hidden="true"
      >
        <path
          d="M12 72C96 86 186 58 248 6"
          stroke="#D91C8A"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeDasharray="6 8"
        />
      </svg>

      {/* Bottom-left Astronaut layered in front of the flight path & card corner */}
      <div className="support-astronaut-wrap" aria-hidden="true">
        <Image
          src={astronautImg}
          alt=""
          priority
          sizes="(max-width: 640px) 112px, (max-width: 1024px) 146px, 176px"
          className="support-astronaut-img"
        />
      </div>
    </>
  );
}
