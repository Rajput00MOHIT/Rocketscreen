import type { StaticImageData } from 'next/image';
import { ROUTES } from '@/lib/constants/routes';
import simplicityImg from '@/assets/about us/everything we do/Simplycity.png';
import connectionImg from '@/assets/about us/everything we do/connection.png';
import innovationImg from '@/assets/about us/everything we do/innovation.png';
import reliabilityImg from '@/assets/about us/everything we do/Reliability.png';

export interface CoreValueItem {
  id: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  imageSrc: StaticImageData;
  imageAlt: string;
}

export const CORE_VALUES_DATA: readonly CoreValueItem[] = [
  {
    id: 'simplicity',
    title: 'Simplicity',
    description: 'Make complex screen management feel effortless.',
    ctaLabel: 'Explore solution',
    ctaHref: ROUTES.marketing.solutions,
    imageSrc: simplicityImg,
    imageAlt: 'Pink 3D geometric interconnected blocks representing Simplicity',
  },
  {
    id: 'connection',
    title: 'Connection',
    description: 'Bring people, tools, and information together.',
    ctaLabel: 'Explore solution',
    ctaHref: ROUTES.marketing.solutions,
    imageSrc: connectionImg,
    imageAlt: 'Pink 3D connected network of three spherical nodes representing Connection',
  },
  {
    id: 'innovation',
    title: 'Innovation',
    description: 'Keep finding smarter ways to improve screen experiences.',
    ctaLabel: 'Explore solution',
    ctaHref: ROUTES.marketing.solutions,
    imageSrc: innovationImg,
    imageAlt: 'Pink 3D flower-like geometric symbol representing Innovation',
  },
  {
    id: 'reliability',
    title: 'Reliability',
    description: 'Build dependable experiences businesses can count on.',
    ctaLabel: 'Explore solution',
    ctaHref: ROUTES.marketing.solutions,
    imageSrc: reliabilityImg,
    imageAlt: 'Pink 3D shield with circular checkmark badge representing Reliability',
  },
] as const;
