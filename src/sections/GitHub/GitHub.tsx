import { ArrowUpRight, Star } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ContributionCalendar } from '../../components/ContributionCalendar/ContributionCalendar';
import { SectionReveal } from '../../components/MotionPrimitives/MotionPrimitives';
import { personalInfo } from '../../data/personalInfo';

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
}

const GITHUB_USERNAME = personalInfo.githubUsername;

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
    <section id="github" className="px-5 py-10 sm:px-8" aria-labelledby="github-heading">
      <SectionReveal>
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-green)]" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--text-secondary)]">
                Open Source
              </span>
            </div>
            <h2
              id="github-heading"
              className="mt-2 font-bold tracking-[-0.03em] text-[var(--text-primary)]"
              style={{ fontSize: 'var(--heading-md)', lineHeight: 1.2 }}
            >
              GitHub Contributions
            </h2>
          </div>

          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-1 rounded-[var(--radius-sm)] border border-[var(--grid-border)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-green)] hover:text-[var(--accent-green)]"
          >
            <span>@{GITHUB_USERNAME}</span>
            <ArrowUpRight className="h-3 w-3 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <div className="mt-5">
          <ContributionCalendar username={GITHUB_USERNAME} />
        </div>

        <div className="mt-7">
          <div className="flex items-center justify-between">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--text-secondary)]">
              Recent Public Repositories
            </p>
            {!reposLoading && !reposError && repos.length > 0 && (
              <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                {repos.length} repositories
              </span>
            )}
          </div>

          {reposLoading ? (
            <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-28 animate-pulse rounded-[var(--radius-lg)] border border-[var(--grid-border)] bg-[var(--bg-surface)]"
                />
              ))}
            </div>
          ) : reposError || repos.length === 0 ? (
            <p className="mt-3 rounded-[var(--radius-md)] border border-dashed border-[var(--grid-border)] bg-[var(--bg-surface)] px-4 py-3 font-mono text-xs text-[var(--text-secondary)]">
              Public repositories can be viewed directly on{' '}
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="text-[var(--accent-green)] underline"
              >
                GitHub
              </a>
              .
            </p>
          ) : (
            <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
              {repos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex min-h-[116px] flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--grid-border)] bg-[var(--bg-surface)] p-4 shadow-[var(--shadow-subtle)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-green)] hover:bg-[var(--bg-surface-tint)]/35 hover:shadow-[var(--shadow-card)]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="truncate text-sm font-bold tracking-[-0.01em] text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-green-deep)]">
                        {repo.name}
                      </span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-secondary)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-green)]" />
                    </div>
                    {repo.description ? (
                      <p className="mt-1.5 line-clamp-2 text-[13px] leading-[1.55] text-[var(--text-secondary)]">
                        {repo.description}
                      </p>
                    ) : (
                      <p className="mt-1.5 font-mono text-[11px] italic text-[var(--text-secondary)]/75">
                        No description provided
                      </p>
                    )}
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2 border-t border-[var(--grid-border)]/70 pt-2.5">
                    {repo.language ? (
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-[var(--text-primary)]">
                        <span className="h-2 w-2 rounded-full bg-[var(--accent-green)]" />
                        <span>{repo.language}</span>
                      </span>
                    ) : (
                      <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                        Repository
                      </span>
                    )}

                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--text-secondary)]">
                      <Star className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
                      <span>{repo.stargazers_count}</span>
                    </span>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </SectionReveal>
    </section>
  );
}
