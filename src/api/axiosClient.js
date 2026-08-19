import axios from 'axios';

/**
 * Shared Axios instance for all GitHub REST API calls.
 *
 * Intentionally unauthenticated: shipping a Personal Access Token in a
 * frontend bundle would expose it to anyone who opens dev tools, since
 * client-side env vars are baked into the build, not kept secret. This
 * client relies on GitHub's unauthenticated rate limit (60 requests/hour
 * per IP). If higher limits are needed later, requests should be proxied
 * through a backend that holds the token server-side.
 */
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_GITHUB_API_BASE_URL || 'https://api.github.com',
  headers: {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
  },
  timeout: 10000,
});

export default apiClient;
