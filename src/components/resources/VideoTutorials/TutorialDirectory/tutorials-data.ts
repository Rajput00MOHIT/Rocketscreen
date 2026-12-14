import type { StaticImageData } from 'next/image';
import accountImg from '@/assets/video-tutorials/integration/account.png';
import navigateImg from '@/assets/video-tutorials/integration/navigate.png';
import createImg from '@/assets/video-tutorials/integration/create.png';
import uploadImg from '@/assets/video-tutorials/integration/upload.png';

export type TutorialCategory =
  | 'All'
  | 'Multipurpose'
  | 'Sales Teams'
  | 'Dashboards and Analytics'
  | 'Productivity';

export interface VideoTutorialItem {
  id: string;
  title: string;
  category: Exclude<TutorialCategory, 'All'>;
  thumbnailSrc: StaticImageData;
  thumbnailAlt: string;
  videoUrl?: string;
  displayOrder: number;
  isPublished: boolean;
}

export const TUTORIAL_FILTER_CATEGORIES: readonly TutorialCategory[] = [
  'All',
  'Multipurpose',
  'Sales Teams',
  'Dashboards and Analytics',
  'Productivity',
] as const;

export const VIDEO_TUTORIALS_DATA: readonly VideoTutorialItem[] = [
  {
    id: 'account-sign-up',
    title: 'Account Sign-up',
    category: 'Multipurpose',
    thumbnailSrc: accountImg,
    thumbnailAlt: 'Account Sign-up video tutorial thumbnail',
    displayOrder: 1,
    isPublished: true,
  },
  {
    id: 'navigate-home-screen',
    title: 'Navigate Home Screen',
    category: 'Productivity',
    thumbnailSrc: navigateImg,
    thumbnailAlt: 'Navigate Home Screen video tutorial thumbnail',
    displayOrder: 2,
    isPublished: true,
  },
  {
    id: 'create-a-channel',
    title: 'Create a Channel',
    category: 'Multipurpose',
    thumbnailSrc: createImg,
    thumbnailAlt: 'Create a Channel video tutorial thumbnail',
    displayOrder: 3,
    isPublished: true,
  },
  {
    id: 'upload-content',
    title: 'Upload Content',
    category: 'Dashboards and Analytics',
    thumbnailSrc: uploadImg,
    thumbnailAlt: 'Upload Content video tutorial thumbnail',
    displayOrder: 4,
    isPublished: true,
  },
] as const;
