import API from './api';

export const getPlacementsApi = async () => {
  const response = await API.get('/placements');
  return response.data;
};

export const createPlacementApi = async (data) => {
  const response = await API.post('/placements', data);
  return response.data;
};

export const updatePlacementApi = async (id, data) => {
  const response = await API.put(`/placements/${id}`, data);
  return response.data;
};

export const deletePlacementApi = async (id) => {
  const response = await API.delete(`/placements/${id}`);
  return response.data;
};
