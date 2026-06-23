export interface AppEnvironment {
  apiBaseUrl: string;
  keycloak: {
    url: string;
    realm: string;
    clientId: string;
  };
}

export const environment: AppEnvironment = {
  apiBaseUrl: 'https://hb-support-service.up.railway.app',
  keycloak: {
    url: 'https://iam.hubinity.app',
    realm: 'hibit',
    clientId: 'hb-support-web',
  },
};
