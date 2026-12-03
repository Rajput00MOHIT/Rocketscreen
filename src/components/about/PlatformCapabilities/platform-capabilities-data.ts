export interface PlatformCapabilityItem {
  id: string;
  title: string;
  description: string;
}

export const PLATFORM_CAPABILITIES_DATA: readonly PlatformCapabilityItem[] = [
  {
    id: 'content-management',
    title: 'Content Management',
    description: 'Create and organize screen content.',
  },
  {
    id: 'app-integrations',
    title: 'App Integrations',
    description: 'Connect the tools you already use.',
  },
  {
    id: 'flexible-players',
    title: 'Flexible Players',
    description: 'Choose how your screens connect.',
  },
  {
    id: 'remote-management',
    title: 'Remote Management',
    description: 'Manage and schedule content centrally.',
  },
] as const;
