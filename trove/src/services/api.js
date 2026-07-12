import axios from 'axios';

const api = axios.create({
  baseURL: 'https://fakestoreapi.com',
  timeout: 10000,
});

export const fetchProducts = () => api.get('/products').then((res) => res.data);

export const fetchProductById = (id) => api.get(`/products/${id}`).then((res) => res.data);

export const createProduct = (product) => api.post('/products', product).then((res) => res.data);

export const loginRequest = ({ username, password }) =>
  api.post('/auth/login', { username, password }).then((res) => res.data);

export default api;
