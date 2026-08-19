import { useQuery } from '@tanstack/react-query';
import { getUser } from '../api.js';

/**
 * Fetches a GitHub user's profile.
 *
 * Shared by both the search page (to validate a username before
 * navigating) and the profile page (to render it) under the same query
 * key, so React Query serves the cached result instead of re-fetching
 * when the user lands on /user/:username right after searching.
 */
export function useUserProfile(username) {
  return useQuery({
    queryKey: ['githubUser', username],
    queryFn: () => getUser(username),
    enabled: Boolean(username),
    retry: (failureCount, error) => {
      // Don't retry on 404 — it's a definitive "user not found".
      if (error?.response?.status === 404) return false;
      return failureCount < 1;
    },
  });
}
