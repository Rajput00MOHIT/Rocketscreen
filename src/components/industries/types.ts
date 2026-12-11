import type { StaticImageData } from 'next/image';

export interface IndustrySpaceItem {
  id: string;
  title: string;
  description: string;
  image: StaticImageData;
  imageAlt: string;
}
