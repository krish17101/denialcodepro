import { pageSeo } from '../../lib/public/page-seo';
import Link from 'next/link';
import { guideCases } from '../../lib/public/guide-cases';
import { memberRequest, publicGuides } from '../../lib/public/guides';
export const metadata = pageSeo("/guides", "Medical billing guides for denied, missing and duplicate claims", "Find the first record to check for a missing claim, inactive coverage, a duplicate denial, payer order, a medical records request or an appeal deadline.");

export default function GuidesPage() {
  return (
    <main id="main-content" tabIndex={-1} className="mx-auto max-w-5xl px-5 py-12">
      <h1 className="text-3xl font-bold text-navy-800">Claim investigation guides</h1>
      <p className="mt-4 text-slate-600">
        Choose the guide that matches the question on your desk. If you still need to identify the decision, start with{' '}
        <Link className="font-semibold underline" href="/guides/find-the-claim-response#first-check">the claim-response guide</Link>.
        Each guide shows the first record to open, the next step for different findings, and the sources behind it.
      </p>
      <nav aria-label="Quick links" className="mt-4 flex flex-col items-start font-semibold text-navy-800">
        <Link className="inline-flex min-h-11 items-center py-2 underline" href={memberRequest.href}>{memberRequest.title}</Link>
        <Link className="inline-flex min-h-11 items-center py-2 underline" href="/search">Look up an adjustment or remark code</Link>
      </nav>
      <ul className="guide-index">
        {publicGuides.map(g => {
          const item = guideCases.find(c => c.slug === g.slug);
          const href = '/guides/' + g.slug;
          return (
            <li key={g.slug}>
              <div>
                <h2><Link href={href}>{g.title}</Link></h2>
                <p>{g.summary}</p>
              </div>
              {item && (
                <Link href={href + '#compare-records'} className="guide-sample">
                  <span>Fictional case</span>{item.title}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
      <Link className="mt-8 inline-block font-semibold text-navy-700 underline" href="/tools/evidence-checklist">Build a checklist from what you know</Link>
    </main>
  );
}
