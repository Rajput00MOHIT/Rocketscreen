import type { Metadata } from 'next';
import React from 'react';
import { FAQSection, type FAQItemData } from '@/components/marketing';
import { Footer, FixedBottomCTA } from '@/components/layout';

export const metadata: Metadata = {
  title: 'RocketScreens FAQ: Players, Apps, Offline Playback & Pricing',
  description:
    'Answers to common RocketScreens questions: which players to use, offline playback, supported content and apps, mobile management and pricing.',
  openGraph: {
    title: 'RocketScreens FAQ',
    description: 'Players, apps, offline playback and pricing — answered.',
    type: 'website',
  },
};

const FAQ_PAGE_ITEMS: readonly FAQItemData[] = [
  {
    id: 'what-is-rocketscreens',
    question: 'What is RocketScreens?',
    answer:
      'RocketScreens is cloud-based digital signage software. It shows dashboards and updates from apps such as Salesforce, Power BI, Tableau, Google Workspace and Microsoft 365 on TVs and other screens, together with your own images, videos, PDFs and presentations.',
  },
  {
    id: 'how-does-it-work',
    question: 'How does it work?',
    answer:
      'Connect apps or upload content, combine them into a channel, and assign the channel to a player connected to a screen. Changes to the channel reach every assigned screen.',
  },
  {
    id: 'free-trial',
    question: 'Is there a free trial?',
    answer:
      'Yes — 14 days, no credit card required. You can invite your team during the trial.',
  },
  {
    id: 'technical-skills',
    question: 'Do I need technical skills?',
    answer:
      "No coding is needed. You'll need permission to view the reports you want to display in the source app, and a device or smart TV browser for each screen.",
  },
  {
    id: 'where-display-channels',
    question: 'Where can I display my channels?',
    answer:
      'On any TV or monitor through one of three players: a Physical Player (e.g., Amazon Fire TV Stick or Android media player), the Desktop Player (an app on a computer connected to the screen) or the WebTV Player (a link opened in a smart TV or PC browser).',
  },
  {
    id: 'physical-player',
    question: 'What is a Physical Player?',
    answer:
      'A small media device, such as an Amazon Fire TV Stick or Android media player, plugged into the screen and running the RocketScreens app.',
  },
  {
    id: 'desktop-player',
    question: 'What is the Desktop Player?',
    answer:
      "The RocketScreens desktop app running on a computer that's connected to the screen — useful when you already have a PC there.",
  },
  {
    id: 'webtv-player',
    question: 'What is the WebTV Player?',
    answer:
      "A registration link you open in a smart TV's (or PC's) web browser, then claim in your account. No extra hardware is needed. Available on Professional and Enterprise.",
  },
  {
    id: 'how-many-players',
    question: 'How many players can I register?',
    answer:
      "As many as you need — you're billed per active screen.",
  },
  {
    id: 'offline-playback',
    question: 'What happens if a player loses its internet connection?',
    answer:
      'Players cache their content and keep playing offline. You can turn on notifications to know when a player goes offline.',
  },
  {
    id: 'fire-tv-updates',
    question: 'How do I keep the Fire TV app up to date?',
    answer:
      'Turn on automatic updates: on the Fire TV home screen go to Settings → Applications → Appstore → Automatic Updates → On. You can also search "RocketScreens" in the Amazon Appstore to update manually.',
  },
  {
    id: 'supported-content',
    question: 'What content can I put in a channel?',
    answer:
      'Images, videos (including MP4), GIFs, PDFs and PowerPoint files, Canva designs, live or static websites, and app content such as dashboards, calendars, news, weather and leaderboards.',
  },
  {
    id: 'supported-apps',
    question: 'Which apps can I connect?',
    answer:
      'See the Apps & Integrations directory for the full list, including Salesforce, HubSpot, Power BI, Tableau, Asana, Trello, Jira, Google and Microsoft apps, Slack and news sources.',
  },
  {
    id: 'website-blocked-or-slow',
    question: "A website loads slowly or won't display. What can I do?",
    answer:
      'Some websites block being shown inside other apps. Use the Static Website app, which loads a still version of the page (without animations). Sites behind a simple username and password can use the HTTP Basic Auth Website app.',
  },
  {
    id: 'website-preview-vs-device',
    question: 'Why does a website show in preview but not on my screen?',
    answer:
      "Some sites block the preview window but still render on a physical player. If you're using a desktop or browser-based player, use the Static Website app.",
  },
  {
    id: 'mobile-app-management',
    question: 'Can I manage screens from my phone?',
    answer:
      'Yes. The RocketScreens mobile app (iOS, Android, Amazon) lets you design with Canva, upload content, edit channels and players, and change schedules.',
  },
  {
    id: 'team-management',
    question: 'Can different teams manage their own screens?',
    answer:
      'Yes — workspaces and player groups separate content and screens by team, department or location.',
  },
  {
    id: 'pricing-calculation',
    question: 'How is pricing calculated?',
    answer:
      'Per screen per month on Standard and Professional (lower with annual billing); Enterprise is quoted. See Pricing.',
  },
] as const;

export default function FAQPage() {
  return (
    <div className="flex-1 flex flex-col justify-between">
      <main className="flex-1 flex flex-col" id="main-content">
        <FAQSection
          headingLine1="Everything you need to know"
          headingLine2="about RocketScreens"
          items={FAQ_PAGE_ITEMS}
        />

        {/* Global Shared Footer */}
        <Footer />
      </main>

      {/* Shared Fixed Bottom CTA Bar */}
      <FixedBottomCTA />
    </div>
  );
}
