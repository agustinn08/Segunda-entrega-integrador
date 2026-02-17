// Configu api
export const API_CONFIG = {
  baseURL: 'https://6993722dfade7a9ec0f2ba63.mockapi.io/api/v1',
  endpoints: {
    products: '/Products',
    users: '/users'
  }
};

// URL
export const API_URLS = {
  products: `${API_CONFIG.baseURL}${API_CONFIG.endpoints.products}`,
  users: `${API_CONFIG.baseURL}${API_CONFIG.endpoints.users}`
};
