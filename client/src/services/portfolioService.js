import API from './api';

export const getPortfolioApi = async () => {
  const response = await API.get('/portfolio');
  return response.data;
};

export const updatePortfolioApi = async (data) => {
  const response = await API.put('/portfolio', data);
  return response.data;
};
