import React, { useId } from 'react';
import rocketscreensLogo from '@/assets/brand/logo/rocketscreens-logo.png';
import { getBlogBannerConfig, type BlogBannerConfig } from '@/lib/blog/bannerConfig';

export interface BlogBannerIllustrationProps {
  post: {
    slug: string;
    title: string;
    category: string;
    excerpt?: string;
    metaDescription?: string;
  };
  className?: string;
}

function TvScreenContent({ config }: { config: BlogBannerConfig }) {
  const { screenType, entity, seed } = config;
  const accent = seed % 2 === 0 ? '#E11D8B' : '#F26444';
  const accentSoft = seed % 2 === 0 ? '#FCE7F3' : '#FFEDD5';

  switch (screenType) {
    case 'comparison':
      return (
        <>
          <text x="364" y="405" fontFamily="Inter, Arial, sans-serif" fontSize="14" fontWeight="700" fill="#17171C">
            {entity} vs RocketScreens
          </text>
          <rect x="688" y="390" width="144" height="24" rx="12" fill={accentSoft} />
          <text x="760" y="406" textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontSize="11" fontWeight="600" fill={accent}>
            Live Comparison
          </text>
          <rect x="364" y="426" width="148" height="48" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
          <text x="378" y="446" fontFamily="Inter, Arial, sans-serif" fontSize="10" fill="#64748B">Setup Speed</text>
          <text x="378" y="464" fontFamily="Inter, Arial, sans-serif" fontSize="14" fontWeight="700" fill="#17171C">&lt; 2 mins</text>
          <rect x="524" y="426" width="148" height="48" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
          <text x="538" y="446" fontFamily="Inter, Arial, sans-serif" fontSize="10" fill="#64748B">App Integrations</text>
          <text x="538" y="464" fontFamily="Inter, Arial, sans-serif" fontSize="14" fontWeight="700" fill="#17171C">100+ Apps</text>
          <rect x="684" y="426" width="148" height="48" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
          <text x="698" y="446" fontFamily="Inter, Arial, sans-serif" fontSize="10" fill="#64748B">Security</text>
          <text x="698" y="464" fontFamily="Inter, Arial, sans-serif" fontSize="14" fontWeight="700" fill="#10B981">Zero Public Links</text>
          <rect x="364" y="486" width="468" height="122" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
          <rect x="364" y="486" width="468" height="30" rx="10" fill="#F1F5F9" />
          <text x="380" y="505" fontFamily="Inter, Arial, sans-serif" fontSize="11" fontWeight="600" fill="#475569">Capability</text>
          <text x="625" y="505" fontFamily="Inter, Arial, sans-serif" fontSize="11" fontWeight="600" fill="#475569">{entity}</text>
          <text x="745" y="505" fontFamily="Inter, Arial, sans-serif" fontSize="11" fontWeight="700" fill={accent}>RocketScreens</text>
          <text x="380" y="536" fontFamily="Inter, Arial, sans-serif" fontSize="11" fill="#334155">Authenticated Live Dashboards</text>
          <circle cx="648" cy="532" r="7" fill="#E2E8F0" />
          <circle cx="775" cy="532" r="7" fill="#10B981" />
          <line x1="378" y1="552" x2="818" y2="552" stroke="#F1F5F9" />
          <text x="380" y="570" fontFamily="Inter, Arial, sans-serif" fontSize="11" fill="#334155">Multi-Location Player Control</text>
          <circle cx="648" cy="566" r="7" fill="#CBD5E1" />
          <circle cx="775" cy="566" r="7" fill="#10B981" />
          <line x1="378" y1="584" x2="818" y2="584" stroke="#F1F5F9" />
          <text x="380" y="598" fontFamily="Inter, Arial, sans-serif" fontSize="11" fill="#334155">Hardware-Agnostic Players</text>
          <circle cx="648" cy="594" r="7" fill="#E2E8F0" />
          <circle cx="775" cy="594" r="7" fill="#10B981" />
        </>
      );

    case 'crm':
      return (
        <>
          <text x="364" y="405" fontFamily="Inter, Arial, sans-serif" fontSize="14" fontWeight="700" fill="#17171C">
            {entity} Revenue Wall
          </text>
          <rect x="704" y="390" width="128" height="24" rx="12" fill="#DCFCE7" />
          <text x="768" y="406" textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontSize="11" fontWeight="600" fill="#15803D">
            +18.4% QoQ
          </text>
          <rect x="364" y="426" width="148" height="50" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
          <text x="378" y="446" fontFamily="Inter, Arial, sans-serif" fontSize="10" fill="#64748B">Open Pipeline</text>
          <text x="378" y="466" fontFamily="Inter, Arial, sans-serif" fontSize="15" fontWeight="700" fill="#17171C">$2.48M</text>
          <rect x="524" y="426" width="148" height="50" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
          <text x="538" y="446" fontFamily="Inter, Arial, sans-serif" fontSize="10" fill="#64748B">Closed Won</text>
          <text x="538" y="466" fontFamily="Inter, Arial, sans-serif" fontSize="15" fontWeight="700" fill={accent}>$840K</text>
          <rect x="684" y="426" width="148" height="50" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
          <text x="698" y="446" fontFamily="Inter, Arial, sans-serif" fontSize="10" fill="#64748B">Win Rate</text>
          <text x="698" y="466" fontFamily="Inter, Arial, sans-serif" fontSize="15" fontWeight="700" fill="#17171C">34.2%</text>
          <rect x="364" y="488" width="232" height="120" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="380" y="509" fontFamily="Inter, Arial, sans-serif" fontSize="11" fontWeight="700" fill="#17171C">Team Leaderboard</text>
          <rect x="380" y="522" width="196" height="16" rx="4" fill="#F1F5F9" />
          <rect x="380" y="522" width="164" height="16" rx="4" fill={accent} />
          <rect x="380" y="548" width="196" height="16" rx="4" fill="#F1F5F9" />
          <rect x="380" y="548" width="136" height="16" rx="4" fill="#F26444" />
          <rect x="380" y="574" width="196" height="16" rx="4" fill="#F1F5F9" />
          <rect x="380" y="574" width="112" height="16" rx="4" fill="#FB923C" />
          <rect x="608" y="488" width="224" height="120" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="624" y="509" fontFamily="Inter, Arial, sans-serif" fontSize="11" fontWeight="700" fill="#17171C">Quarterly Velocity</text>
          <polyline points="626,584 662,566 700,572 738,540 776,546 814,520" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="814" cy="520" r="4.5" fill={accent} />
        </>
      );

    case 'analytics':
      return (
        <>
          <text x="364" y="405" fontFamily="Inter, Arial, sans-serif" fontSize="14" fontWeight="700" fill="#17171C">
            {entity} Live Dashboard
          </text>
          <rect x="708" y="390" width="124" height="24" rx="12" fill={accentSoft} />
          <text x="770" y="406" textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontSize="11" fontWeight="600" fill={accent}>
            Auto-Refresh
          </text>
          <rect x="364" y="426" width="148" height="48" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
          <text x="378" y="446" fontFamily="Inter, Arial, sans-serif" fontSize="10" fill="#64748B">Monthly Revenue</text>
          <text x="378" y="464" fontFamily="Inter, Arial, sans-serif" fontSize="14" fontWeight="700" fill="#17171C">$1.84M</text>
          <rect x="524" y="426" width="148" height="48" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
          <text x="538" y="446" fontFamily="Inter, Arial, sans-serif" fontSize="10" fill="#64748B">Active KPIs</text>
          <text x="538" y="464" fontFamily="Inter, Arial, sans-serif" fontSize="14" fontWeight="700" fill="#17171C">24 Tracked</text>
          <rect x="684" y="426" width="148" height="48" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
          <text x="698" y="446" fontFamily="Inter, Arial, sans-serif" fontSize="10" fill="#64748B">Target Attainment</text>
          <text x="698" y="464" fontFamily="Inter, Arial, sans-serif" fontSize="14" fontWeight="700" fill="#10B981">106.4%</text>
          <rect x="364" y="486" width="292" height="122" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
          <rect x="386" y="546" width="24" height="46" rx="4" fill="#CBD5E1" />
          <rect x="424" y="528" width="24" height="64" rx="4" fill="#94A3B8" />
          <rect x="462" y="514" width="24" height="78" rx="4" fill={accent} />
          <rect x="500" y="534" width="24" height="58" rx="4" fill="#F26444" />
          <rect x="538" y="504" width="24" height="88" rx="4" fill={accent} />
          <rect x="576" y="520" width="24" height="72" rx="4" fill="#FB923C" />
          <rect x="614" y="498" width="24" height="94" rx="4" fill="#10B981" />
          <rect x="668" y="486" width="164" height="122" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
          <circle cx="750" cy="542" r="34" fill="none" stroke="#F1F5F9" strokeWidth="12" />
          <circle cx="750" cy="542" r="34" fill="none" stroke={accent} strokeWidth="12" strokeDasharray="155 220" strokeLinecap="round" />
          <text x="750" y="547" textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontSize="13" fontWeight="700" fill="#17171C">74%</text>
          <text x="750" y="596" textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontSize="10" fill="#64748B">Goal Progress</text>
        </>
      );

    case 'project':
      return (
        <>
          <text x="364" y="405" fontFamily="Inter, Arial, sans-serif" fontSize="14" fontWeight="700" fill="#17171C">
            {entity} Sprint Board
          </text>
          <rect x="708" y="390" width="124" height="24" rx="12" fill="#EFF6FF" />
          <text x="770" y="406" textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontSize="11" fontWeight="600" fill="#2563EB">
            Live Sync
          </text>
          <rect x="364" y="426" width="148" height="182" rx="10" fill="#F8FAFC" stroke="#E2E8F0" />
          <text x="378" y="448" fontFamily="Inter, Arial, sans-serif" fontSize="11" fontWeight="700" fill="#475569">To Do (4)</text>
          <rect x="376" y="460" width="124" height="40" rx="6" fill="#FFFFFF" stroke="#E2E8F0" />
          <rect x="386" y="470" width="44" height="8" rx="4" fill="#FDE68A" />
          <rect x="386" y="484" width="96" height="6" rx="3" fill="#CBD5E1" />
          <rect x="376" y="508" width="124" height="40" rx="6" fill="#FFFFFF" stroke="#E2E8F0" />
          <rect x="386" y="518" width="52" height="8" rx="4" fill="#BFDBFE" />
          <rect x="386" y="532" width="84" height="6" rx="3" fill="#CBD5E1" />
          <rect x="524" y="426" width="148" height="182" rx="10" fill="#F8FAFC" stroke="#E2E8F0" />
          <text x="538" y="448" fontFamily="Inter, Arial, sans-serif" fontSize="11" fontWeight="700" fill={accent}>In Progress (3)</text>
          <rect x="536" y="460" width="124" height="40" rx="6" fill="#FFFFFF" stroke={accent} strokeWidth="1.2" />
          <rect x="546" y="470" width="48" height="8" rx="4" fill={accentSoft} />
          <rect x="546" y="484" width="94" height="6" rx="3" fill="#94A3B8" />
          <rect x="536" y="508" width="124" height="40" rx="6" fill="#FFFFFF" stroke="#E2E8F0" />
          <rect x="546" y="518" width="40" height="8" rx="4" fill="#FED7AA" />
          <rect x="546" y="532" width="88" height="6" rx="3" fill="#CBD5E1" />
          <rect x="684" y="426" width="148" height="182" rx="10" fill="#F8FAFC" stroke="#E2E8F0" />
          <text x="698" y="448" fontFamily="Inter, Arial, sans-serif" fontSize="11" fontWeight="700" fill="#15803D">Done (9)</text>
          <rect x="696" y="460" width="124" height="40" rx="6" fill="#FFFFFF" stroke="#E2E8F0" />
          <rect x="706" y="470" width="46" height="8" rx="4" fill="#BBF7D0" />
          <rect x="706" y="484" width="92" height="6" rx="3" fill="#CBD5E1" />
          <rect x="696" y="508" width="124" height="40" rx="6" fill="#FFFFFF" stroke="#E2E8F0" />
          <rect x="706" y="518" width="54" height="8" rx="4" fill="#BBF7D0" />
          <rect x="706" y="532" width="80" height="6" rx="3" fill="#CBD5E1" />
        </>
      );

    case 'facility':
    case 'industry':
      return (
        <>
          <text x="364" y="405" fontFamily="Inter, Arial, sans-serif" fontSize="14" fontWeight="700" fill="#17171C">
            {entity} Display Hub
          </text>
          <rect x="708" y="390" width="124" height="24" rx="12" fill="#DCFCE7" />
          <text x="770" y="406" textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontSize="11" fontWeight="600" fill="#15803D">
            All Zones Active
          </text>
          <rect x="364" y="426" width="148" height="48" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
          <text x="378" y="446" fontFamily="Inter, Arial, sans-serif" fontSize="10" fill="#64748B">Active Displays</text>
          <text x="378" y="464" fontFamily="Inter, Arial, sans-serif" fontSize="14" fontWeight="700" fill="#17171C">48 Screens</text>
          <rect x="524" y="426" width="148" height="48" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
          <text x="538" y="446" fontFamily="Inter, Arial, sans-serif" fontSize="10" fill="#64748B">Daily Efficiency</text>
          <text x="538" y="464" fontFamily="Inter, Arial, sans-serif" fontSize="14" fontWeight="700" fill={accent}>98.2%</text>
          <rect x="684" y="426" width="148" height="48" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
          <text x="698" y="446" fontFamily="Inter, Arial, sans-serif" fontSize="10" fill="#64748B">Sync Status</text>
          <text x="698" y="464" fontFamily="Inter, Arial, sans-serif" fontSize="14" fontWeight="700" fill="#10B981">Real-Time</text>
          <rect x="364" y="486" width="232" height="122" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="380" y="509" fontFamily="Inter, Arial, sans-serif" fontSize="11" fontWeight="700" fill="#17171C">Live Announcements</text>
          <rect x="380" y="522" width="200" height="22" rx="5" fill={accentSoft} />
          <text x="390" y="537" fontFamily="Inter, Arial, sans-serif" fontSize="10" fontWeight="600" fill={accent}>Shift &amp; Schedule Updates</text>
          <rect x="380" y="552" width="200" height="22" rx="5" fill="#F1F5F9" />
          <text x="390" y="567" fontFamily="Inter, Arial, sans-serif" fontSize="10" fill="#475569">Safety &amp; Zone Metrics</text>
          <rect x="608" y="486" width="224" height="122" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="624" y="509" fontFamily="Inter, Arial, sans-serif" fontSize="11" fontWeight="700" fill="#17171C">Daily Throughput</text>
          <rect x="626" y="562" width="22" height="32" rx="3" fill="#CBD5E1" />
          <rect x="658" y="544" width="22" height="50" rx="3" fill={accent} />
          <rect x="690" y="532" width="22" height="62" rx="3" fill="#F26444" />
          <rect x="722" y="548" width="22" height="46" rx="3" fill="#FB923C" />
          <rect x="754" y="524" width="22" height="70" rx="3" fill="#10B981" />
          <rect x="786" y="536" width="22" height="58" rx="3" fill={accent} />
        </>
      );

    default:
      return (
        <>
          <text x="364" y="405" fontFamily="Inter, Arial, sans-serif" fontSize="14" fontWeight="700" fill="#17171C">
            {entity} Network
          </text>
          <rect x="704" y="390" width="128" height="24" rx="12" fill={accentSoft} />
          <text x="768" y="406" textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontSize="11" fontWeight="600" fill={accent}>
            Synced Live
          </text>
          <rect x="364" y="426" width="148" height="48" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
          <text x="378" y="446" fontFamily="Inter, Arial, sans-serif" fontSize="10" fill="#64748B">Lobby Screen</text>
          <text x="378" y="464" fontFamily="Inter, Arial, sans-serif" fontSize="13" fontWeight="700" fill="#10B981">● Online</text>
          <rect x="524" y="426" width="148" height="48" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
          <text x="538" y="446" fontFamily="Inter, Arial, sans-serif" fontSize="10" fill="#64748B">Sales Floor TV</text>
          <text x="538" y="464" fontFamily="Inter, Arial, sans-serif" fontSize="13" fontWeight="700" fill="#10B981">● Online</text>
          <rect x="684" y="426" width="148" height="48" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
          <text x="698" y="446" fontFamily="Inter, Arial, sans-serif" fontSize="10" fill="#64748B">HQ Breakroom</text>
          <text x="698" y="464" fontFamily="Inter, Arial, sans-serif" fontSize="13" fontWeight="700" fill="#10B981">● Online</text>
          <rect x="364" y="486" width="468" height="122" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="382" y="510" fontFamily="Inter, Arial, sans-serif" fontSize="11" fontWeight="700" fill="#17171C">Active Channel Playlist</text>
          <rect x="382" y="524" width="136" height="68" rx="8" fill={accentSoft} />
          <text x="394" y="548" fontFamily="Inter, Arial, sans-serif" fontSize="11" fontWeight="700" fill={accent}>01. Live Feed</text>
          <text x="394" y="566" fontFamily="Inter, Arial, sans-serif" fontSize="10" fill="#64748B">Auto-updated</text>
          <rect x="530" y="524" width="136" height="68" rx="8" fill="#F1F5F9" />
          <text x="542" y="548" fontFamily="Inter, Arial, sans-serif" fontSize="11" fontWeight="700" fill="#17171C">02. Team KPIs</text>
          <text x="542" y="566" fontFamily="Inter, Arial, sans-serif" fontSize="10" fill="#64748B">Scheduled 24/7</text>
          <rect x="678" y="524" width="136" height="68" rx="8" fill="#ECFDF5" />
          <text x="690" y="548" fontFamily="Inter, Arial, sans-serif" fontSize="11" fontWeight="700" fill="#065F46">03. Alerts</text>
          <text x="690" y="566" fontFamily="Inter, Arial, sans-serif" fontSize="10" fill="#047857">Cloud synced</text>
        </>
      );
  }
}

export function BlogBannerIllustration({
  post,
  className = '',
}: BlogBannerIllustrationProps) {
  const uid = useId().replace(/:/g, '');
  const config = getBlogBannerConfig(post);
  const { gradient, headlineLines, subtitle, bottomLabel, seed } = config;

  const cx1 = 140 + (seed % 180);
  const cy1 = 130 + (seed % 120);
  const cx2 = 980 + (seed % 140);
  const cy2 = 620 + (seed % 110);
  const subtitleY = headlineLines.length === 1 ? 252 : 272;

  const bgGradId = `bg-${uid}`;
  const pillGradId = `pg-${uid}`;
  const clipId = `cp-${uid}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1200 800"
      fill="none"
      role="img"
      aria-label={`${post.title} illustration banner`}
      className={['w-full h-full block', className].filter(Boolean).join(' ')}
    >
      <defs>
        <linearGradient id={bgGradId} x1={gradient.x1} y1={gradient.y1} x2={gradient.x2} y2={gradient.y2}>
          <stop offset="0%" stopColor={gradient.c1} />
          <stop offset="52%" stopColor={gradient.c2} />
          <stop offset="100%" stopColor={gradient.c3} />
        </linearGradient>
        <linearGradient id={pillGradId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.22)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.12)" />
        </linearGradient>
        <clipPath id={clipId}>
          <rect width="1200" height="800" rx="28" />
        </clipPath>
      </defs>

      <g clipPath={`url(#${clipId})`}>
        <rect width="1200" height="800" fill={`url(#${bgGradId})`} />
        <circle cx={cx1} cy={cy1} r="220" fill="#FFFFFF" fillOpacity="0.06" />
        <circle cx={cx2} cy={cy2} r="260" fill="#FFFFFF" fillOpacity="0.07" />

        {/* RocketScreens White Logo Container */}
        <rect x="440" y="48" width="320" height="54" rx="12" fill="#FFFFFF" />
        <image
          href={rocketscreensLogo.src}
          x="464"
          y="58"
          width="272"
          height="34"
          preserveAspectRatio="xMidYMid meet"
        />

        {/* Headline & Subtitle */}
        {headlineLines.length === 1 ? (
          <text
            x="600"
            y="198"
            textAnchor="middle"
            fontFamily="Inter, -apple-system, BlinkMacSystemFont, Arial, sans-serif"
            fontSize="48"
            fontWeight="700"
            fill="#FFFFFF"
            letterSpacing="-0.8"
          >
            {headlineLines[0]}
          </text>
        ) : (
          <>
            <text
              x="600"
              y="176"
              textAnchor="middle"
              fontFamily="Inter, -apple-system, BlinkMacSystemFont, Arial, sans-serif"
              fontSize="44"
              fontWeight="700"
              fill="#FFFFFF"
              letterSpacing="-0.8"
            >
              {headlineLines[0]}
            </text>
            <text
              x="600"
              y="226"
              textAnchor="middle"
              fontFamily="Inter, -apple-system, BlinkMacSystemFont, Arial, sans-serif"
              fontSize="44"
              fontWeight="700"
              fill="#FFFFFF"
              letterSpacing="-0.8"
            >
              {headlineLines[1]}
            </text>
          </>
        )}

        <text
          x="600"
          y={subtitleY}
          textAnchor="middle"
          fontFamily="Inter, -apple-system, BlinkMacSystemFont, Arial, sans-serif"
          fontSize="21"
          fontWeight="400"
          fill="#FFFFFF"
          fillOpacity="0.94"
        >
          {subtitle}
        </text>

        {/* TV Frame & Stand */}
        <polygon points="572,648 628,648 644,680 556,680" fill="#0B0B0F" />
        <rect x="330" y="346" width="540" height="308" rx="18" fill="#0B0B0F" />
        <rect x="342" y="358" width="516" height="276" rx="10" fill="#FFFFFF" />

        {/* Topic-Specific Vector TV Screen UI */}
        <TvScreenContent config={config} />

        {/* Bottom Topic Pill */}
        <rect
          x="440"
          y="716"
          width="320"
          height="44"
          rx="22"
          fill={`url(#${pillGradId})`}
          stroke="#FFFFFF"
          strokeOpacity="0.65"
          strokeWidth="1.5"
        />
        <text
          x="600"
          y="744"
          textAnchor="middle"
          fontFamily="Inter, -apple-system, BlinkMacSystemFont, Arial, sans-serif"
          fontSize="17"
          fontWeight="600"
          fill="#FFFFFF"
        >
          {bottomLabel}
        </text>
      </g>
    </svg>
  );
}
