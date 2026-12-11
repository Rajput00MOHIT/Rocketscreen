import type { StaticImageData } from 'next/image';
import scottPreszlerImg from '@/assets/about us/CEO.png';
import nickPadgettImg from '@/assets/about us/Director.png';

export interface LeadershipMember {
  id: string;
  name: string;
  designation: string;
  imageSrc: StaticImageData;
  imageAlt: string;
}

export const LEADERSHIP_MEMBERS: readonly LeadershipMember[] = [
  {
    id: 'scott-preszler',
    name: 'Scott Preszler',
    designation: 'Founder',
    imageSrc: scottPreszlerImg,
    imageAlt: 'Scott Preszler, CEO, Founder + Creator at RocketScreens',
  },
  {
    id: 'Vikas Dameriya',
    name: 'Vikas Dameriya',
    designation: 'CEO',
    imageSrc: nickPadgettImg,
    imageAlt: 'Vikas Dameriya, Director, Product Development at RocketScreens',
  },
] as const;
