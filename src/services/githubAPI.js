import axios from 'axios';

const githubToken = import.meta.env.VITE_APP_GITHUB_API_KEY;

const headers = githubToken
  ? { Authorization: `token ${githubToken}` }
  : {};

export const fetchGitHubUser = async (username) => {
  try {
    const response = await axios.get(`https://api.github.com/users/${username}`, { headers });
    return response.data;
  } catch (error) {
    throw error;
  }
};

