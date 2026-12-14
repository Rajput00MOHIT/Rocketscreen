/**
 * Validated Environment Variables Access
 */

export const env = {
  appName: process.env.NEXT_PUBLIC_APP_NAME || 'RocketScreens',
  appUrl: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3001',
  appEnv: (process.env.NEXT_PUBLIC_APP_ENV || process.env.NODE_ENV || 'development') as
    | 'development'
    | 'production'
    | 'test',
  apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || '/api',
  dashboardUrl: process.env.NEXT_PUBLIC_APP_DASHBOARD_URL || '/app',
  googleClientId: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || '',
  microsoftClientId: process.env.NEXT_PUBLIC_MICROSOFT_CLIENT_ID || '',
  stripePublishableKey: process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || '',
  recaptchaSiteKey: process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || '',
  isProduction: process.env.NODE_ENV === 'production',
  isDevelopment: process.env.NODE_ENV === 'development',
} as const;
