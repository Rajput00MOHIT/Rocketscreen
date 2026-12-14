/**
 * Spaces Data for "What Do You Want to Achieve?" Spaces Section
 */

export interface SpaceItem {
  id: string;
  title: string;
  titleLine1?: string;
  titleLine2?: string;
  description: string;
}

export const SPACES_DATA: readonly SpaceItem[] = [
  {
    id: 'offices-lobbies',
    title: 'Offices & Lobbies',
    titleLine1: 'Offices &',
    titleLine2: 'Lobbies',
    description:
      'Company news, dashboards, announcements and visitor welcomes.',
  },
  {
    id: 'retail-spaces',
    title: 'Retail Spaces',
    description:
      'Product highlights, offers, branded visuals and social posts.',
  },
  {
    id: 'operations-areas',
    title: 'Operations Areas',
    description:
      'Performance metrics, safety notices and shift updates.',
  },
  {
    id: 'meeting-shared-spaces',
    title: 'Meeting & Shared Spaces',
    description:
      'Room schedules, presentations and project updates.',
  },
] as const;

