import { useState } from 'react';

type Tab = 'json' | 'api';

const SAMPLE_JSON = '{"name":"Kashif Hussain","role":"Full-Stack Software Engineer","stack":["React","TypeScript","ASP.NET Core","SQL Server"]}';

const MOCK_ENDPOINTS: Record<string, { status: number; latency: string; body: unknown }> = {
  '/api/profile': {
    status: 200,
    latency: '18ms',
    body: {
      name: 'Kashif Hussain',
      title: 'Full-Stack Software Engineer',
      location: 'Islamabad / Rawalpindi, Pakistan',
    },
  },
  '/api/projects': {
    status: 200,
    latency: '24ms',
    body: [
      { id: 1, name: 'DriverDoc Admin Dashboard', stack: ['React 19', 'ASP.NET Core', 'SQL Server'] },
      { id: 2, name: 'TJ Sports Complex', stack: ['React', '.NET 8', 'SQL Server'] },
    ],
  },
  '/api/health': {
    status: 200,
    latency: '6ms',
    body: { status: 'healthy', timestamp: '2026-11-27T12:00:00Z' },
  },
};

export function Playground() {
  const [tab, setTab] = useState<Tab>('json');
  const [jsonInput, setJsonInput] = useState(SAMPLE_JSON);
  const [jsonError, setJsonError] = useState<string | null>(null);
  const [selectedEndpoint, setSelectedEndpoint] = useState<string>('/api/profile');

  const formatJson = (spaces: number) => {
    try {
      const parsed = JSON.parse(jsonInput);
      setJsonInput(JSON.stringify(parsed, null, spaces));
      setJsonError(null);
    } catch (err) {
      setJsonError(err instanceof Error ? err.message : 'Invalid JSON');
    }
  };

  const activeResponse = MOCK_ENDPOINTS[selectedEndpoint];

  return (
    <section id="playground" className="px-5 py-8 sm:px-8" aria-labelledby="playground-heading">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="playground-heading" className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--text-secondary)]">
          Playground
        </h2>

        <div className="flex gap-1" role="tablist" aria-label="Playground demos">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'json'}
            onClick={() => setTab('json')}
            className={`rounded border px-2.5 py-1 font-mono text-[11px] transition-colors ${
              tab === 'json'
                ? 'border-[var(--accent-green)] bg-[var(--accent-green-soft)] text-[var(--accent-green)]'
                : 'border-[var(--grid-border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            JSON Formatter
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'api'}
            onClick={() => setTab('api')}
            className={`rounded border px-2.5 py-1 font-mono text-[11px] transition-colors ${
              tab === 'api'
                ? 'border-[var(--accent-green)] bg-[var(--accent-green-soft)] text-[var(--accent-green)]'
                : 'border-[var(--grid-border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            API Viewer
          </button>
        </div>
      </div>

      <div className="mt-4 rounded border border-[var(--grid-border)] bg-[var(--bg-surface)] p-4">
        {tab === 'json' ? (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                Paste JSON to format or minify
              </span>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => formatJson(2)}
                  className="rounded border border-[var(--grid-border)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-primary)] hover:border-[var(--accent-green)]"
                >
                  Format
                </button>
                <button
                  type="button"
                  onClick={() => formatJson(0)}
                  className="rounded border border-[var(--grid-border)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-primary)] hover:border-[var(--accent-green)]"
                >
                  Minify
                </button>
              </div>
            </div>

            <textarea
              value={jsonInput}
              onChange={(e) => setJsonInput(e.target.value)}
              rows={6}
              aria-label="JSON input"
              className="w-full rounded border border-[var(--grid-border)] bg-[var(--bg-main)] p-2.5 font-mono text-xs text-[var(--text-primary)] focus:border-[var(--accent-green)] focus:outline-none"
            />

            {jsonError && (
              <p className="font-mono text-[11px] text-red-600 dark:text-red-400">
                Error: {jsonError}
              </p>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {Object.keys(MOCK_ENDPOINTS).map((endpoint) => (
                  <button
                    key={endpoint}
                    type="button"
                    onClick={() => setSelectedEndpoint(endpoint)}
                    className={`rounded border px-2 py-0.5 font-mono text-[11px] transition-colors ${
                      selectedEndpoint === endpoint
                        ? 'border-[var(--accent-green)] bg-[var(--accent-green-soft)] text-[var(--accent-green)]'
                        : 'border-[var(--grid-border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    GET {endpoint}
                  </button>
                ))}
              </div>

              <span className="font-mono text-[11px] text-[var(--accent-green)]">
                {activeResponse.status} OK · {activeResponse.latency}
              </span>
            </div>

            <pre className="overflow-x-auto pb-1 rounded border border-[var(--grid-border)] bg-[var(--bg-main)] p-3 font-mono text-xs text-[var(--text-primary)]">
              {JSON.stringify(activeResponse.body, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </section>
  );
}

