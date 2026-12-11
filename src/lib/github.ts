/**
 * Live GitHub counts for the Resume stats strip (products built and
 * stars earned), fetched from the public GitHub API. Cached for a day
 * (unauthenticated API limits) and degraded to a snapshot fallback so
 * builds/renders never break when the API is unreachable or rate
 * limited. Fallback values are the profile totals when this file was
 * written; live fetches supersede them whenever they succeed.
 */
export interface GithubStats {
  /** Owned, non-fork public repositories ("products built"). */
  repos: number;
  /** Total stars across those repositories. */
  stars: number;
}

const FALLBACK: GithubStats = { repos: 23, stars: 163 };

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
