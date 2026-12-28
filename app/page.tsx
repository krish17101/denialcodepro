import Link from 'next/link';
import { ArrowRight, ArrowUpRight, ListChecks } from 'lucide-react';
import { TopicIcon } from './components/TopicIcon';
import { CasePreview } from './components/CasePreview';
import { StructuredData } from './components/StructuredData';
import { SearchBox } from './components/v3/SearchBox';
import { guideCases } from '../lib/public/guide-cases';
import { brand, origin, pageSeo } from '../lib/public/page-seo';

export const metadata = pageSeo("/", "Medical billing claim denial guides", "Investigate a rejected or denied medical claim. Compare the response with the submitted claim, check filing deadlines, and choose a supported next step.");

export default function HomePage() {
  const previews = guideCases.map(({ slug, title, records }) => ({ slug, title, records }));
  return (
    <main id="main-content" tabIndex={-1} className="claim-home">
      <StructuredData data={{ '@context': 'https://schema.org', '@type': 'WebSite', '@id': origin + '/#website', url: origin + '/', name: brand, inLanguage: 'en-US', publisher: { '@type': 'Organization', '@id': origin + '/#publisher', name: brand, url: origin + '/about' } }} />
      <section className="claim-intro" aria-labelledby="claim-title">
        <div className="claim-width claim-hero">
          <div>
            <p className="claim-eyebrow">U.S. medical billing guides</p>
            <h1 id="claim-title">Find the next step for a <span>denied claim.</span></h1>
            <p className="claim-lead">
              Search the wording on your notice, a remittance code or both. Find a guide and check the official code lists.
            </p>
            <SearchBox home />
          </div>
          <CasePreview cases={previews} />
        </div>
      </section>
      <section className="claim-width claim-topics" aria-labelledby="topics-title">
        <div className="claim-heading">
          <h2 id="topics-title">Browse by billing issue</h2>
          <Link href="/guides">All guides <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
        <ul className="claim-grid">
          {guideCases.map(item => (
            <li key={item.slug}>
              <Link className="claim-topic" href={'/guides/' + item.slug}>
                <TopicIcon slug={item.slug} />
                <div>
                  <h3>{item.topic}</h3>
                  <p>{item.hint}</p>
                </div>
                <ArrowUpRight className="claim-jump" size={17} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
        <div className="evidence-invite">
          <ListChecks size={32} aria-hidden="true" />
          <div>
            <h2>Gather the evidence for a follow-up</h2>
            <p>Choose what you know to build a checklist of records and questions. No patient details needed.</p>
          </div>
          <Link href="/tools/evidence-checklist">Build a checklist <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
        <p className="claim-footnote">
          These educational guides help you investigate a claim. Check the actual payer instructions and deadlines before acting.
          Code searches link to official X12 lists. <Link href="/methodology">How we check sources</Link>
        </p>
      </section>
    </main>
  );
}
