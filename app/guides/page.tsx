import Link from 'next/link';
import { ArrowRight, ListChecks } from 'lucide-react';
import { SearchBox } from '../components/v3/SearchBox';
import { guideCases } from '../../lib/public/guide-cases';
import { memberRequest, publicGuides, remittanceExample } from '../../lib/public/guides';
import { pageSeo } from '../../lib/public/page-seo';
import { GuideDirectory } from './GuideDirectory';

export const metadata = pageSeo('/guides', 'Medical claim denial guides for billers',
  'Search a payer notice or remittance code. Compare records for duplicate claims, prior authorization, coverage and filing deadlines with worked examples.');

const cards = publicGuides.map(({ slug, title }) => {
  const example = guideCases.find(item => item.slug === slug);
  if (!example) throw new Error('Missing example for ' + slug);
  return { slug, title, group: example.group, hint: example.hint, example: example.title };
});

export default function GuidesPage() {
  return (
    <main id="main-content" tabIndex={-1} className="guide-directory">
      <div className="directory-intro">
        <div className="claim-width directory-inner">
          <div>
            <p className="claim-eyebrow">U.S. medical billing</p>
            <h1>Claim denial guides</h1>
            <p className="directory-lead">Search by code, notice wording or both. Each guide shows which records to compare and what to ask next.</p>
            <SearchBox directory />
          </div>
          <nav className="directory-shortcuts" aria-label="Common billing questions">
            <h2>Start with a question</h2>
            <Link href={remittanceExample.href}>How do I read a Medicare remittance?<ArrowRight size={17} aria-hidden="true" /></Link>
            <Link href={memberRequest.href}>What if the member already replied?<ArrowRight size={17} aria-hidden="true" /></Link>
            <Link href="/guides/find-the-claim-response#first-check">Was the claim rejected or denied?<ArrowRight size={17} aria-hidden="true" /></Link>
          </nav>
        </div>
      </div>
      <div className="claim-width">
        <GuideDirectory cards={cards} />
        <div className="evidence-invite">
          <ListChecks size={30} aria-hidden="true" />
          <div>
            <h2>Unsure which record to open?</h2>
            <p>Choose what you know to get a checklist for your next call.</p>
          </div>
          <Link href="/tools/evidence-checklist">Build a checklist <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
      </div>
    </main>
  );
}
