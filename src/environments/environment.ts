import { Environment } from './environment.model';

export const environment: Environment = {
  production: false,
  appName: 'Admin Template UI Pro',
  apiBaseUrl: 'https://localhost:5001/api',
  tokenRefreshEndpoint: '/auth/refresh',
  version: '0.0.0',
};
