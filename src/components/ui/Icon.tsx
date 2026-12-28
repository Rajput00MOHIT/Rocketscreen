import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Mail,
  Menu,
  Plus,
  RefreshCw,
  Search,
  Settings,
  Tv,
  X,
  type LucideIcon,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const ICON_MAP = {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Mail,
  Menu,
  Plus,
  RefreshCw,
  Search,
  Settings,
  Tv,
  X,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof ICON_MAP;

export interface IconProps extends React.SVGProps<SVGSVGElement> {
  name: IconName;
  size?: number | string;
  className?: string;
  'aria-label'?: string;
}

export function Icon({
  name,
  size = 20,
  className,
  'aria-label': ariaLabel,
  ...props
}: IconProps) {
  const IconComponent = ICON_MAP[name];

  if (!IconComponent) {
    return null;
  }

  return (
    <IconComponent
      size={size}
      className={cn('shrink-0', className)}
      aria-label={ariaLabel}
      aria-hidden={!ariaLabel}
      {...props}
    />
  );
}
