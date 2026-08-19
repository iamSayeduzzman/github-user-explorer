import { QueryClient } from '@tanstack/react-query';

/**
 * Centralized React Query configuration.
 *
 * - staleTime: GitHub profile/repo data doesn't change second-to-second,
 *   so we treat it as fresh for 2 minutes to avoid redundant refetches
 *   when navigating back and forth between search and profile views.
 * - retry: capped at 1. GitHub's API returns a definitive 404 for unknown
 *   users, which should surface immediately rather than being retried.
 * - refetchOnWindowFocus: disabled — refetching a profile every time the
 *   browser tab regains focus isn't useful for this read-heavy app and
 *   would burn through the unauthenticated rate limit.
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 2,
      gcTime: 1000 * 60 * 10,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});
