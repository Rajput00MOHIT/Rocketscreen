import React from 'react';
import Image from 'next/image';
import logoSvg from '@/assets/brand/logo/rocketscreens-logo.svg';

/**
 * Physical media player box mockup — sleek matte-black hardware unit
 * with RocketScreens wordmark on top and subtle blue status LED.
 */
export function PhysicalPlayerMockup({ className = '' }: { className?: string }) {
  return (
    <div className={`tp-mockup tp-mockup--physical ${className}`} aria-hidden="true">
      <div className="tp-box">
        <div className="tp-box-top">
          <div className="tp-box-logo-wrap">
            <Image
              src={logoSvg}
              alt=""
              width={136}
              height={24}
              className="tp-box-logo-img"
            />
          </div>
        </div>
        <div className="tp-box-front">
          <span className="tp-box-led" />
        </div>
      </div>
      <div className="tp-device-shadow tp-device-shadow--box" />
    </div>
  );
}

/**
 * Desktop Player mockup — silver all-in-one desktop monitor
 * displaying the RocketScreens logo on a clean white screen.
 */
export function DesktopPlayerMockup({ className = '' }: { className?: string }) {
  return (
    <div className={`tp-mockup tp-mockup--desktop ${className}`} aria-hidden="true">
      <div className="tp-imac">
        <div className="tp-imac-bezel">
          <div className="tp-imac-screen">
            <Image
              src={logoSvg}
              alt=""
              width={180}
              height={32}
              className="tp-screen-logo"
            />
          </div>
        </div>
        <div className="tp-imac-chin" />
        <div className="tp-imac-stand-neck" />
        <div className="tp-imac-stand-base" />
      </div>
      <div className="tp-device-shadow tp-device-shadow--imac" />
    </div>
  );
}

/**
 * WebTV Player mockup — slim black Smart TV on dual feet with RocketScreens logo,
 * paired with a compact streaming box and remote control in the foreground.
 */
export function WebTVPlayerMockup({ className = '' }: { className?: string }) {
  return (
    <div className={`tp-mockup tp-mockup--webtv ${className}`} aria-hidden="true">
      <div className="tp-tv-assembly">
        <div className="tp-tv-frame">
          <div className="tp-tv-screen">
            <Image
              src={logoSvg}
              alt=""
              width={190}
              height={34}
              className="tp-screen-logo"
            />
          </div>
        </div>
        <div className="tp-tv-legs">
          <span className="tp-tv-leg tp-tv-leg--left" />
          <span className="tp-tv-leg tp-tv-leg--right" />
        </div>

        {/* Foreground mini box & remote */}
        <div className="tp-tv-accessories">
          <div className="tp-mini-box">
            <span className="tp-mini-box-led" />
          </div>
          <div className="tp-remote">
            <span className="tp-remote-power" />
            <span className="tp-remote-dpad" />
            <div className="tp-remote-btns">
              <span />
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>
      </div>
      <div className="tp-device-shadow tp-device-shadow--tv" />
    </div>
  );
}

/**
 * Hero composite mockup — overlapping Desktop Monitor (left-back)
 * and Smart TV + Media Box + Remote (right-front) matching the PDF reference.
 */
export function ThreePlayersHeroMockup() {
  return (
    <div
      className="tp-hero-mockup"
      role="img"
      aria-label="RocketScreens Desktop Player, Smart TV WebTV Player, and Physical Media Player hardware"
    >
      <div className="tp-hero-desktop-layer">
        <DesktopPlayerMockup />
      </div>
      <div className="tp-hero-webtv-layer">
        <WebTVPlayerMockup />
      </div>
    </div>
  );
}
