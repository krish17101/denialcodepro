'use client';
import Link from 'next/link';
import { useId, useState } from 'react';
import { Search } from 'lucide-react';
import { isCodeQuery, searchGuideLinks, suggestedTopics } from '../../../lib/public/search';

/** Suggestions are matched only against the published original guides. */
const homeTopics = ['Duplicate claim', 'Timely filing', 'Prior authorization'];

export function SearchBox({ initialQuery = '', home = false, submitted = false }: {
  initialQuery?: string;
  home?: boolean;
  submitted?: boolean;
}) {
  const [value, setValue] = useState(initialQuery);
  const id = useId();
  const privacyId = `${id}-search-privacy`;
  const q = value.trim();
  const hasSubmitted = submitted && q.length > 0 && q === initialQuery.trim();
  const suggestions = !hasSubmitted && q.length >= 2 ? searchGuideLinks(q).slice(0, 3) : [];
  const topics = home ? homeTopics : suggestedTopics;
  return <div className={home ? 'claim-search' : 'rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 shadow-sm sm:p-6'}>
    <form action="/search" method="get" onSubmit={event => {
      event.preventDefault();
      const destination = q ? '/search#' + new URLSearchParams({ q }).toString() : '/search';
      if (location.pathname + location.search + location.hash === destination) {
        document.getElementById('results-heading')?.focus();
      } else {
        window.location.assign(destination);
      }
    }} role="search" aria-label="Search billing guides">
      <label htmlFor={id} className={home ? 'sr-only' : 'mb-3 block font-semibold text-navy-800'}>Search by billing issue or code</label>
      <div className={home ? 'claim-search-field' : 'flex flex-col gap-3 sm:flex-row'}>
        <input id={id} type="search" value={value} onChange={e => setValue(e.target.value)} placeholder="Try CO-19 or status" autoComplete="off" spellCheck={false} aria-describedby={privacyId} maxLength={180} className="min-w-0 flex-1 rounded-lg border border-slate-400 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-500" />
        <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-lg bg-navy-800 px-5 py-3 font-semibold text-white hover:bg-navy-900"><Search aria-hidden="true" className="h-4 w-4" />Search</button>
      </div>
      <p id={privacyId} className={home ? 'claim-privacy' : 'mt-3 text-sm leading-relaxed text-slate-600'}>
        Leave out patient details. Typed searches may appear in your browser history.
      </p>
    </form>
    <noscript><p className="mt-3">Choose a suggested topic or <a className="underline" href="/guides">browse the guides</a>. Typed search requires JavaScript.</p></noscript>
    {!q && <div className={home ? 'claim-tries' : 'mt-4 flex flex-wrap items-center gap-2'}>
      <span className={home ? undefined : 'text-sm text-slate-600'}>Try</span>
      {topics.map(topic => (
        <Link key={topic} href={`/search?q=${encodeURIComponent(topic)}`}
          className={home ? undefined : 'rounded-full bg-slate-100 px-3 py-2 text-sm font-medium text-navy-800 hover:bg-slate-200'}>
          {topic}
        </Link>
      ))}
    </div>}
    {!hasSubmitted && <p role="status" className={home ? 'claim-status' : 'mt-4 text-sm text-slate-600'}>
      {q.length < 2 ? (home ? '' : 'Search the guides available on this website.') :
        isCodeQuery(q) ? 'Select Search to open the official code lookup and choose what to investigate.' :
        suggestions.length ? `${suggestions.length} suggested ${suggestions.length === 1 ? 'guide' : 'guides'}` :
        'No matching guide yet. Try correction, rejection, or deadline.'}
    </p>}
    {suggestions.length > 0 && <ul aria-label="Suggested guides" className="mt-2 divide-y divide-slate-200">{suggestions.map(g => <li key={g.slug}><Link href={g.href} className="block rounded-lg py-3 text-sm font-semibold text-navy-800 underline underline-offset-4 hover:text-emerald-800">{g.title}</Link></li>)}</ul>}
  </div>;
}
