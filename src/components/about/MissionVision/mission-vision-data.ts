import type { StaticImageData } from 'next/image';
import ourMissionImg from '@/assets/about us/Our mission.png';
import ourVisionImg from '@/assets/about us/our vision.png';

export interface MissionVisionItem {
  id: 'mission' | 'vision';
  title: string;
  description: string;
  imageSrc: StaticImageData;
  imageAlt: string;
}

export const MISSION_VISION_ITEMS: readonly MissionVisionItem[] = [
  {
    id: 'mission',
    title: 'Our Mission',
    description:
      'Simplifying screen management for smarter, connected business communication.',
    imageSrc: ourMissionImg,
    imageAlt:
      'Three interconnected pink puzzle pieces connected by a thin pink line representing Our Mission',
  },
  {
    id: 'vision',
    title: 'Our Vision',
    description:
      'To create a world where every screen becomes an opportunity to inform, engage, and inspire.',
    imageSrc: ourVisionImg,
    imageAlt:
      'Upward-trending pink arrow pointing to a target center touched by a hand representing Our Vision',
  },
] as const;
