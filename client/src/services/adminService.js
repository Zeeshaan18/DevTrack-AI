import API from './api';

export const getUsersApi = async () => {
  const response = await API.get('/admin/users');
  return response.data;
};

export const deleteUserApi = async (id) => {
  const response = await API.delete(`/admin/users/${id}`);
  return response.data;
};

export const getSystemStatsApi = async () => {
  const response = await API.get('/admin/stats');
  return response.data;
};
