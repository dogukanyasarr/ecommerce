import axios from 'axios';

const api = axios.create({
  baseURL: "https://fakestoreapiserver.reactbd.org/api",
});

export const getProducts = async () => {
  const response = await api.get('/products');
  return response.data.data;
};
export const getReviews = async () => {
  const response = await api.get('/reviews');
  return response.data.data;
};

export const getUsers = async () => {
  const response = await api.get('/users');
  return response.data.data;
};