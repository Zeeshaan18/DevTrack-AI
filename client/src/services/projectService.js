import API from './api';

export const getProjectsApi = async (search = '') => {
  const response = await API.get(`/projects${search ? `?search=${encodeURIComponent(search)}` : ''}`);
  return response.data;
};

export const createProjectApi = async (formData) => {
  const isMultipart = formData instanceof FormData;
  const response = await API.post('/projects', formData, {
    headers: isMultipart ? { 'Content-Type': 'multipart/form-data' } : {},
  });
  return response.data;
};

export const updateProjectApi = async (id, formData) => {
  const isMultipart = formData instanceof FormData;
  const response = await API.put(`/projects/${id}`, formData, {
    headers: isMultipart ? { 'Content-Type': 'multipart/form-data' } : {},
  });
  return response.data;
};

export const deleteProjectApi = async (id) => {
  const response = await API.delete(`/projects/${id}`);
  return response.data;
};
