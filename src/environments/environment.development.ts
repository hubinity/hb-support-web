import type { AppEnvironment } from './environment';

export const environment: AppEnvironment = {
  apiBaseUrl: 'http://localhost:8080',
  keycloak: {
    url: 'http://localhost:8081',
    realm: 'hibit',
    clientId: 'hb-support-web',
  },
};
