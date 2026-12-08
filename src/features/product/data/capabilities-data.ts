import { StaticImageData } from 'next/image';
import connectFavToolImg from '@/assets/Digital display section/Connect your fav. tool.png';
import allInOnePlaceImg from '@/assets/Digital display section/all in one place.png';
import createChanelWayImg from '@/assets/Digital display section/create your chanel way.png';
import manageAllScreenImg from '@/assets/Digital display section/manage all screen.png';
import showScreenAtATimeImg from '@/assets/Digital display section/shwo screen at a time.png';

export interface ProductCapabilityItem {
  id: string;
  category: string;
  heading: string;
  description: string;
  image: StaticImageData;
  imageAlt: string;
  /** 'text-left' = text on left, visual on right; 'text-right' = visual on left, text on right */
  layoutDirection: 'text-left' | 'text-right';
}

export const PRODUCT_CAPABILITIES: readonly ProductCapabilityItem[] = [
  {
    id: 'integrations',
    category: 'Integrations',
    heading: 'Connect the Tools Your Business Already Uses',
    description:
      'Connect applications such as Salesforce, Power BI, Google Workspace, Microsoft 365, and more. Bring data and information from your existing business tools into RocketScreens and display it on your screens.',
    image: connectFavToolImg,
    imageAlt:
      'RocketScreens workspace integrations panel showing connected tools including Google, Jira, and Salesforce with connect status indicators',
    layoutDirection: 'text-left',
  },
  {
    id: 'content',
    category: 'Apps',
    heading: 'Manage Content for Your Screens',
    description:
      'Access 120+ apps for dashboards, reports, social media, videos, websites, and business updates. Create display-ready content using your connected applications or uploaded media.',
    image: allInOnePlaceImg,
    imageAlt:
      'RocketScreens apps and content library showing folders, media cards, and content organization toolbar',
    layoutDirection: 'text-right',
  },
  {
    id: 'channels',
    category: 'Channels',
    heading: 'Organize Your Content Into Channels',
    description:
      'Combine multiple apps, images, videos, presentations, and other content into channels. Arrange them into playlists and decide what appears on your screens and in what order.',
    image: createChanelWayImg,
    imageAlt:
      'RocketScreens channel builder showing channels list, playlist items, and presentation layout options',
    layoutDirection: 'text-left',
  },
  {
    id: 'players',
    category: 'Players',
    heading: 'Connect and Manage Your Screens From Anywhere',
    description:
      'Connect your physical, desktop, and web players, assign channels, and manage your digital signage displays from one centralized platform.',
    image: manageAllScreenImg,
    imageAlt:
      'RocketScreens player and display management interface with player registration and device controls',
    layoutDirection: 'text-right',
  },
  {
    id: 'scheduling',
    category: 'Scheduling',
    heading: 'Automate What Appears on Your Screens',
    description:
      "Schedule channels to play on specific days and times. Plan your content in advance and automatically display the right information when it's needed.",
    image: showScreenAtATimeImg,
    imageAlt:
      'RocketScreens scheduling interface for planning timetable and automated dayparting for digital signage',
    layoutDirection: 'text-left',
  },
] as const;
