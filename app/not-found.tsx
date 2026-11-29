import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Page unavailable',
  robots: { index: false, follow: false },
};

export default function NotFound(){return <main id="main-content" tabIndex={-1} className="mx-auto max-w-3xl px-5 py-16"><h1 className="text-3xl font-bold text-navy-800">This page is not available in this release</h1><p className="mt-5 text-slate-600">The current release contains original investigation guides and an evidence checklist. Code-reference and payer-specific pages are not published here.</p><div className="mt-7 flex flex-wrap gap-5"><Link href="/search" className="font-semibold text-navy-700 underline">Look up a remittance code</Link><Link href="/guides" className="font-semibold text-navy-700 underline">Browse investigation guides</Link><Link href="/tools/evidence-checklist" className="font-semibold text-navy-700 underline">Open the evidence checklist</Link></div></main>}
