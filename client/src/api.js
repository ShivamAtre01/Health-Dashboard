import axios from 'axios';


const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';


export const getVaccines = (params) => axios.get(`${API_BASE}/vaccines`, { params }).then(r => r.data);
export const getSummary = (params) => axios.get(`${API_BASE}/summary`, { params }).then(r => r.data);