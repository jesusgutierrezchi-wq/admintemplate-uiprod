import { Environment } from './environment.model';

export const environment: Environment = {
  production: false,
  appName: 'Admin Template UI Pro',
  // Points at the local mock server (`npm run mock-api`) so the template is
  // explorable without a real backend. Swap for your .NET API's URL once you
  // have one running.
  apiBaseUrl: 'http://localhost:3000/api',
  tokenRefreshEndpoint: '/auth/refresh',
  version: '0.0.0',
};
