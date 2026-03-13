import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const BASE = `${BASE_URL}/api/questions`;

export const getAllQuestions = (topic) => {
  const params = topic && topic !== 'All' ? { topic } : {};
  return axios.get(BASE, { params });
};

export const getTopics = () => axios.get(`${BASE_URL}/api/topics`);

export const addQuestion = (question, answer, topic) =>
  axios.post(BASE, { question, answer, topic });

export const updateQuestion = (id, question, answer, topic) =>
  axios.put(`${BASE}/${id}`, { question, answer, topic });

export const deleteQuestion = (id) => axios.delete(`${BASE}/${id}`);