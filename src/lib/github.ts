// Live GitHub counts (repos, stars) for the Resume strip, daily-cached;
// snapshot fallback keeps builds alive when the API is unreachable.
interface GithubStats {
  /** Owned, non-fork public repositories ("products built"). */
  repos: number;
  /** Total stars across those repositories. */
  stars: number;
}

const FALLBACK: GithubStats = { repos: 24, stars: 163 };

export async function getGithubStats(): Promise<GithubStats> {
  try {
    const response = await fetch(
      "https://api.github.com/users/iamsainikhil/repos?per_page=100&type=owner",
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "iamsainikhil-portfolio",
        },
        next: { revalidate: 86400 },
      },
    );
    if (!response.ok) return FALLBACK;
    const repos = (await response.json()) as Array<{
      fork?: boolean;
      stargazers_count?: number;
    }>;
    const owned = repos.filter((repo) => !repo.fork);
    return {
      repos: owned.length,
      stars: owned.reduce((sum, repo) => sum + (repo.stargazers_count ?? 0), 0),
    };
  } catch {
    return FALLBACK;
  }
}
