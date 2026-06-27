import API from './api';

export const getResumesApi = async () => {
  const response = await API.get('/resumes');
  return response.data;
};

export const uploadResumeApi = async (formData) => {
  const response = await API.post('/resumes', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

export const deleteResumeApi = async (id) => {
  const response = await API.delete(`/resumes/${id}`);
  return response.data;
};
