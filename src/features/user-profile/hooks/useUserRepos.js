import { useInfiniteQuery } from '@tanstack/react-query';
import { getUserRepos, REPOS_PER_PAGE } from '../api.js';

/**
 * Fetches a user's repositories one page at a time via "Load more".
 * useInfiniteQuery keeps every fetched page cached under one query key,
 * so paging back and forth (or returning to this profile later within
 * the cache window) doesn't re-request pages already seen.
 */
export function useUserRepos(username) {
  return useInfiniteQuery({
    queryKey: ['githubUserRepos', username],
    queryFn: ({ pageParam }) => getUserRepos(username, pageParam),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) =>
      lastPage.length === REPOS_PER_PAGE ? allPages.length + 1 : undefined,
    enabled: Boolean(username),
  });
}
