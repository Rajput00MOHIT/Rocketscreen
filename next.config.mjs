/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async redirects() {
    return [
      { source: '/powerbi', destination: '/integrations/power-bi', permanent: true },
      { source: '/apps-powerbi', destination: '/integrations/power-bi', permanent: true },
      { source: '/apps-tableau', destination: '/integrations/tableau', permanent: true },
      { source: '/apps-canva', destination: '/integrations/canva', permanent: true },
      { source: '/apps-powerpoint', destination: '/integrations/powerpoint', permanent: true },
      { source: '/salesforce', destination: '/integrations/salesforce', permanent: true },
      { source: '/asana', destination: '/integrations/asana', permanent: true },
      { source: '/trello', destination: '/integrations/trello', permanent: true },
      { source: '/jira-issues', destination: '/integrations/jira', permanent: true },
      { source: '/google-drive', destination: '/integrations/google-drive', permanent: true },
      { source: '/apps-databox', destination: '/integrations/databox', permanent: true },
      { source: '/apps-grafana', destination: '/integrations/grafana', permanent: true },
      { source: '/apps-klipfolio', destination: '/integrations/klipfolio', permanent: true },
      { source: '/checkedup', destination: '/case-studies/checkedup', permanent: true },
      { source: '/dumbfriendsleague', destination: '/case-studies/dumbfriendsleague', permanent: true },
      { source: '/tcwglobal', destination: '/case-studies/tcwglobal', permanent: true },
    ];
  },
};

export default nextConfig;
