import apiClient from '@/api/axiosClient.js';

const REPOS_PER_PAGE = 10;

/**
 * Fetches a single GitHub user's public profile.
 * GitHub returns 404 for unknown usernames, which callers surface as a
 * "user not found" state rather than a generic error.
 */
export async function getUser(username) {
  const { data } = await apiClient.get(`/users/${encodeURIComponent(username)}`);
  return data;
}

/**
 * Fetches one page of a user's public repositories, sorted by most
 * recently updated (the most useful default for a profile explorer).
 */
export async function getUserRepos(username, page = 1) {
  const { data } = await apiClient.get(`/users/${encodeURIComponent(username)}/repos`, {
    params: {
      sort: 'updated',
      direction: 'desc',
      per_page: REPOS_PER_PAGE,
      page,
    },
  });
  return data;
}

export { REPOS_PER_PAGE };
