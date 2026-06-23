import type { AppEnvironment } from './environment.type';

export const environment: AppEnvironment = {
  apiBaseUrl: 'https://hb-support-service.up.railway.app',
  keycloak: {
    url: 'https://iam.hubinity.app',
    realm: 'hibit',
    clientId: 'hb-support-web',
  },
};
