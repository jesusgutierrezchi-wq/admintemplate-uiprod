export interface Environment {
  readonly production: boolean;
  readonly appName: string;
  readonly apiBaseUrl: string;
  readonly tokenRefreshEndpoint: string;
  readonly version: string;
}
