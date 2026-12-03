import type { Metadata } from 'next';
import React from 'react';
import { NotFoundPage } from '@/components/shared';

export const metadata: Metadata = {
  title: '404 - Signal Not Found',
  description:
    'Look like this screen has gone off the grid. Return to the RocketScreens homepage.',
};

export default function NotFound() {
  return <NotFoundPage />;
}
