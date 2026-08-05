import axios from 'axios';

const adminApi = {
  login: async (email, password) => {
    try {
      const response = await axios.post('/api/admin/login', { email, password });
      const token = response.data.token;
      localStorage.setItem('token', token);
      return token;
    } catch (error) {
      console.error(error);
    }
  },
  dashboard: async () => {
    try {
      const response = await axios.get('/api/admin/dashboard');
      const statistics = response.data;
      return statistics;
    } catch (error) {
      console.error(error);
    }
  },
};

export default adminApi;
