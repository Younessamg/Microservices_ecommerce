export const environment = {
  production: false,
  keycloak: {
    issuer: 'http://localhost:8080/realms/micro-achat-realm',
    clientId: 'micro-achat-client',
    secret: 'SMfo8WbUVwF0C7RXotVGqLsAO9EcgjtJ',
    redirectUri: 'http://localhost:4200',
  },
  apiUrl: 'http://localhost:8888'
};
