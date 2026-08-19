# GitHub Explorer

A GitHub user search and profile explorer built with React, Vite, and the GitHub REST API. Search for any GitHub username to view their public profile and browse their repositories.

## Features

- **User search** — search any GitHub username, submit with the button or Enter key
- **Loading, error, and "user not found" states** on both the search and profile views
- **Profile view** — avatar, name, username, bio, location, company, website, follower/following counts, public repo count, and a link to the live GitHub profile
- **Repository listing** — name, description, stars, forks, primary language, last-updated date, and a link to each repo, sorted by most recently updated with "Load more" pagination
- **Skeleton loaders** that mirror the shape of the content while it loads
- **Responsive layout** for mobile, tablet, and desktop
- **Accessible by default** — labeled form controls, visible keyboard focus rings, `aria-live` status regions, semantic landmarks

## Tech stack

| Layer | Choice |
|---|---|
| Build tool | Vite |
| UI | React 18 |
| Routing | React Router v6 |
| Server state / caching | TanStack React Query v5 |
| HTTP client | Axios |
| Styling | SASS (SCSS), no CSS framework |
| Data source | GitHub REST API (unauthenticated) |

## Folder structure

The project uses a **feature-based structure**: each feature owns its components, hooks, and API calls, while `common/` holds cross-feature UI primitives and `app/` holds routing and global providers.

```
src/
├── api/
│   └── axiosClient.js          # Shared Axios instance (GitHub API base URL)
├── app/
│   ├── App.jsx                 # QueryClientProvider + RouterProvider
│   ├── AppLayout.jsx            # Header, footer, <Outlet />
│   ├── queryClient.js           # React Query cache/retry configuration
│   └── router.jsx               # Route definitions
├── common/
│   └── components/              # Spinner, ErrorMessage, Skeleton, NotFoundPage
├── features/
│   ├── user-search/
│   │   ├── SearchPage.jsx       # / — search form + inline validation states
│   │   └── components/
│   │       └── SearchBar.jsx
│   └── user-profile/
│       ├── ProfilePage.jsx      # /user/:username — profile + repos
│       ├── api.js               # getUser, getUserRepos
│       ├── languageColors.js
│       ├── hooks/
│       │   ├── useUserProfile.js   # useQuery — GitHub user profile
│       │   └── useUserRepos.js     # useInfiniteQuery — paginated repos
│       └── components/
│           ├── ProfileHeader.jsx (+ Skeleton)
│           ├── RepoList.jsx (+ Skeleton)
│           └── RepoCard.jsx
└── styles/
    ├── abstracts/                # _variables.scss, _mixins.scss
    ├── base/                     # _reset.scss, _typography.scss
    └── main.scss                 # Entry point
```

Component-level styles are colocated next to their component (e.g. `RepoCard.jsx` / `RepoCard.scss`) and imported directly, rather than living in a separate global styles tree.

## Setup instructions

**Requirements:** Node.js 18+ and npm.

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173` by default.

Other scripts:

```bash
npm run build     # production build to /dist
npm run preview   # preview the production build locally
```

## Environment variables

| Variable | Description |
|---|---|
| `VITE_GITHUB_API_BASE_URL` | Base URL for the GitHub REST API. Defaults to `https://api.github.com` if unset. |

Copy `.env.example` to `.env` to customize:

```bash
cp .env.example .env
```

**No GitHub Personal Access Token is used or required.** Vite bakes `VITE_*` variables into the client bundle at build time, which means anything placed there is visible to anyone who opens dev tools — that makes the frontend an unsafe place to hold a token. This app relies on GitHub's unauthenticated rate limit instead. If you need higher limits for heavier use, the right approach is a small backend/proxy that attaches the token server-side, not adding it here.

## API information

This project calls two unauthenticated GitHub REST API endpoints:

- `GET /users/{username}` — public profile data
- `GET /users/{username}/repos?sort=updated&per_page=10&page=N` — paginated public repositories, most recently updated first

**Rate limit:** 60 requests/hour per IP address for unauthenticated requests. If you hit the limit, the UI surfaces a specific "rate limit reached" message rather than a generic error.

### React Query design notes

- `useUserProfile(username)` and the profile page share the exact same query key (`['githubUser', username]`), so validating a username on the search page and displaying it on the profile page **reuses one cached request** instead of firing it twice.
- `useUserRepos(username)` uses `useInfiniteQuery` so previously loaded repo pages stay cached while paging with "Load more."
- Global defaults (`app/queryClient.js`): 2-minute `staleTime`, retries capped at 1 (and skipped entirely on 404s), `refetchOnWindowFocus` disabled — tuned for a read-heavy app against a rate-limited public API.

## Deployment

This project is configured to deploy automatically to **GitHub Pages** via GitHub Actions.

- **Live URL:** `https://iamsayeduzzman.github.io/github-user-explorer/`
- **Workflow:** `.github/workflows/deploy.yml` — builds the app and publishes `dist/` on every push to `main`
- **Base path:** `vite.config.js` sets `base: '/github-user-explorer/'` so built asset URLs resolve correctly under the repo subpath
- **Client-side routing on Pages:** GitHub Pages has no server-side rewrites, so a direct visit or refresh on a deep link (e.g. `/user/octocat`) would normally 404. This project uses the standard [SPA-on-GitHub-Pages redirect technique](https://github.com/rafgraph/spa-github-pages): `public/404.html` redirects unmatched paths back to `index.html` with the path encoded in the query string, and a small script in `index.html` decodes it and restores the real URL via `history.replaceState` before React Router mounts. `createBrowserRouter`'s `basename` is set to `import.meta.env.BASE_URL` so every route and `<Link>` resolves under `/github-user-explorer/` automatically.

To enable Pages on a fresh clone of this repo: **Settings → Pages → Source → GitHub Actions**, then push to `main`.

## Screenshots

_Add screenshots here once you've run the app locally:_

- Search view (empty, loading, not-found states)
- Profile view (header + repositories)
- Mobile layout

## Future improvements

- Optional backend proxy to support authenticated requests and higher rate limits
- Repository search/filter and sort-order controls (stars, name, forks)
- Organization support (view an org's repos, not just a user's)
- Debounced live search-as-you-type with a suggestions dropdown
- Dark mode using the same token-based SCSS system
- E2E tests (Playwright) and unit tests (Vitest + React Testing Library)
