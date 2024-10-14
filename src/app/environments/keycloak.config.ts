/**
 * Here you can add the configuration related to keycloak
 * So we can use this common config for diffrent environment
 */
import { KeycloakConfig } from 'keycloak-js';

export const keycloakConfig: KeycloakConfig = {
  url: 'https://k8s-lia.unrn.edu.ar/keycloak/',
  realm: 'videoclub05',
  clientId: 'taller-produccion-frontend'
};
