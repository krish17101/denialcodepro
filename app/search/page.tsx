import type { Metadata } from 'next';
import { normalizeQuery } from '../../lib/public/search';
import { SearchWorkspace } from './SearchWorkspace';

export const metadata: Metadata = {
  title: 'Find an investigation guide',
  robots: { index: false, follow: true },
  referrer: 'no-referrer',
};

export default async function SearchPage({ searchParams }: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const params = await searchParams;
  const initialQuery = typeof params.q === 'string' ? normalizeQuery(params.q) : '';

  return <main id="main-content" tabIndex={-1} className="mx-auto max-w-4xl px-5 py-12">
    <h1 className="mb-6 text-3xl font-bold text-navy-800">Find an investigation guide</h1>
    <SearchWorkspace initialQuery={initialQuery} />
  </main>;
}
