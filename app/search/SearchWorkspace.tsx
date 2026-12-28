'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { normalizeQuery } from '../../lib/public/search';
import { SearchBox } from '../components/v3/SearchBox';
import { SearchResults } from '../components/v3/SearchResults';

function subscribe(listener: () => void) {
  window.addEventListener('hashchange', listener);
  return () => window.removeEventListener('hashchange', listener);
}

export function SearchWorkspace({ initialQuery }: { initialQuery: string }) {
  const query = useSyncExternalStore(
    subscribe,
    () => {
      const fragment = new URLSearchParams(window.location.hash.slice(1));
      return normalizeQuery(fragment.get('q') ?? initialQuery);
    },
    () => initialQuery,
  );

  useEffect(() => {
    const submitted = new URLSearchParams(window.location.hash.slice(1)).get('q');
    if (submitted && query === normalizeQuery(submitted)) document.getElementById('results-heading')?.focus();
  }, [query]);

  return <>
    <SearchBox key={query} initialQuery={query} submitted />
    <div className="mt-8"><SearchResults query={query} /></div>
  </>;
}
