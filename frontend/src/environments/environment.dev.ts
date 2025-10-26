export const ENVIRONMENT = {
  PRODUCTION: false,
  API_URL:
    window.location.hostname === 'localhost'
      ? 'http://localhost:3000/api/v1'
      : 'http://backend:3000/api/v1',
};
