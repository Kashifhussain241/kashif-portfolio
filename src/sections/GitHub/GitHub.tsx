import { ExternalLink, Star } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ContributionCalendar } from '../../components/ContributionCalendar/ContributionCalendar';
import { personalInfo } from '../../data/personalInfo';

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
}

const GITHUB_USERNAME = 'Kashifhussain241';

export function GitHub() {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [reposLoading, setReposLoading] = useState(true);
  const [reposError, setReposError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=4`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<GitHubRepo[]>;
      })
      .then((data) => {
        if (cancelled) return;
        setRepos(Array.isArray(data) ? data : []);
        setReposLoading(false);
      })
      .catch(() => {
        if (cancelled) return;
        setReposError(true);
        setReposLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section id="github" className="px-5 py-8 sm:px-8" aria-labelledby="github-heading">
      <div className="flex items-baseline justify-between">
        <h2 id="github-heading" className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--text-secondary)]">
          GitHub Contributions
        </h2>
        <a
          href={personalInfo.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--text-secondary)] hover:text-[var(--accent-green)]"
        >
          <span>@{GITHUB_USERNAME}</span>
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>

      <div className="mt-4">
        <ContributionCalendar username={GITHUB_USERNAME} />
      </div>

      <div className="mt-5">
        <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
          Recent Public Repositories
        </p>

        {reposLoading ? (
          <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {[0, 1].map((i) => (
              <div
                key={i}
                className="h-20 animate-pulse rounded border border-[var(--grid-border)] bg-[var(--bg-surface)]"
              />
            ))}
          </div>
        ) : reposError || repos.length === 0 ? (
          <p className="mt-2.5 font-mono text-xs text-[var(--text-secondary)]">
            Public repositories can be viewed directly on{' '}
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              className="underline hover:text-[var(--accent-green)]"
            >
              GitHub
            </a>
            .
          </p>
        ) : (
          <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {repos.map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col justify-between rounded border border-[var(--grid-border)] bg-[var(--bg-surface)] p-3 transition-colors hover:border-[var(--accent-green)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate font-mono text-xs font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-green)]">
                      {repo.name}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-[var(--text-secondary)]">
                      <Star className="h-3 w-3" />
                      {repo.stargazers_count}
                    </span>
                  </div>
                  {repo.description && (
                    <p className="mt-1 line-clamp-2 text-xs text-[var(--text-secondary)]">
                      {repo.description}
                    </p>
                  )}
                </div>

                {repo.language && (
                  <span className="mt-2 font-mono text-[10px] text-[var(--text-secondary)]">
                    {repo.language}
                  </span>
                )}
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

