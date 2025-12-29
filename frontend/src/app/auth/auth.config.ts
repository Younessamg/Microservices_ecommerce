import { AuthConfig } from 'angular-oauth2-oidc';
import { environment } from '../../environments/environment';

export const authConfig: AuthConfig = {
    issuer: environment.keycloak.issuer,
    clientId: environment.keycloak.clientId,
    redirectUri: environment.keycloak.redirectUri,
    responseType: 'code',
    scope: 'openid profile email',
    showDebugInformation: true,
    requireHttps: false, // Development only

    // Strict discovery document validation - disable for Keycloak compatibility
    strictDiscoveryDocumentValidation: false,

    // Don't use silent refresh for now
    useSilentRefresh: false,

    // Clear hash after login
    clearHashAfterLogin: true,
};
