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
    designation: 'CEO, Founder + Creator',
    imageSrc: scottPreszlerImg,
    imageAlt: 'Scott Preszler, CEO, Founder + Creator at RocketScreens',
  },
  {
    id: 'nick-padgett',
    name: 'Nick Padgett',
    designation: 'Director, Product Development',
    imageSrc: nickPadgettImg,
    imageAlt: 'Nick Padgett, Director, Product Development at RocketScreens',
  },
] as const;
