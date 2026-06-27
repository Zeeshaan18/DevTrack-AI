import API from './api';

export const getInterviewsApi = async () => {
  const response = await API.get('/interviews');
  return response.data;
};

export const createInterviewApi = async (sessionData) => {
  const response = await API.post('/interviews/generate', sessionData);
  return response.data;
};

export const submitAnswerApi = async (sessionId, questionData) => {
  const response = await API.post(`/interviews/${sessionId}/answer`, questionData);
  return response.data;
};
