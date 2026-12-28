import Link from 'next/link';
import { CopyTextButton } from '../components/v3/CopyTextButton';
import { guideCases, type GuideCase } from '../../lib/public/guide-cases';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { brand, origin, pageSeo } from '../../lib/public/page-seo';
import { StructuredData } from '../components/StructuredData';
import { getPublicGuide, memberRequest, remittanceExample } from '../../lib/public/guides';

const followUps: Record<string, { slug: string; finding: number }[]> = {
  'find-the-claim-response': [
    { slug: 'choose-a-correction-or-review', finding: 2 },
    { slug: 'trace-a-duplicate-claim', finding: 4 },
  ],
  'choose-a-correction-or-review': [
    { slug: 'find-the-claim-response', finding: 2 },
    { slug: 'build-a-deadline-evidence-record', finding: 5 },
  ],
  'build-a-deadline-evidence-record': [
    { slug: 'choose-a-correction-or-review', finding: 4 },
    { slug: 'trace-a-medical-records-request', finding: 4 },
  ],
  'workers-comp-medical-claim': [
    { slug: 'check-coverage-on-the-service-date', finding: 5 },
    { slug: 'medicare-other-insurance-primary', finding: 5 },
  ],
  'check-coverage-on-the-service-date': [
    { slug: 'medicare-other-insurance-primary', finding: 1 },
    { slug: 'find-the-claim-response', finding: 4 },
  ],
  'trace-a-duplicate-claim': [
    { slug: 'find-the-claim-response', finding: 3 },
    { slug: 'choose-a-correction-or-review', finding: 2 },
  ],
  'compare-a-prior-authorization-with-the-claim': [
    { slug: 'trace-a-medical-records-request', finding: 3 },
    { slug: 'choose-a-correction-or-review', finding: 4 },
  ],
  'medicare-other-insurance-primary': [
    { slug: 'check-coverage-on-the-service-date', finding: 2 },
    { slug: 'choose-a-correction-or-review', finding: 4 },
  ],
  'trace-a-medical-records-request': [
    { slug: 'build-a-deadline-evidence-record', finding: 2 },
    { slug: 'choose-a-correction-or-review', finding: 4 },
  ],
};

// Keep the released URLs as concrete routes on both hosting platforms.
function guide(slug: string) {
  const entry = getPublicGuide(slug);
  if (!entry) notFound();
  return entry;
}

export function guideMetadata(slug: string): Metadata {
  const g = guide(slug);
  return pageSeo('/guides/' + g.slug, g.title, g.summary, 'article');
}

function CaseComparison({ item }: { item: GuideCase }) {
  return (
    <section id="compare-records" tabIndex={-1} aria-labelledby="case-title" className="guide-case">
      <p className="case-kicker">Fictional case · {item.topic}</p>
      <h2 id="case-title">{item.title}</h2>
      <dl className="guide-pair">
        {item.records.map(([label, value]) => (
          <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
        ))}
      </dl>
      <p className="guide-reading">{item.reading}</p>
      <div className="guide-question">
        <h3>A question for your follow-up</h3>
        <p>“{item.ask}”</p>
        <CopyTextButton key={item.slug} text={item.ask} buttonLabel="Copy question" />
      </div>
      <div className="case-actions">
        <a href={'#finding-' + item.finding}>See the next step for this case <span aria-hidden="true">→</span></a>
        <a href="#first-check">Check the guide’s scope</a>
      </div>
    </section>
  );
}

function RemittanceExample() {
  const question = 'Which adjustment applies to the second service, and is there a separate remark or request for that line?';
  return (
    <aside className="remit-example" aria-labelledby="remit-title">
      <p className="case-kicker">Fictional remittance · One claim</p>
      <h3 id="remit-title">A payment arrived. Which line needs a closer look?</h3>
      <table>
        <caption className="sr-only">Illustrative amounts for two services on the same claim</caption>
        <thead><tr><th scope="col">Service</th><th scope="col">Billed</th><th scope="col">Paid</th></tr></thead>
        <tbody>
          <tr><th scope="row">Line 1 · Visit</th><td>$90</td><td>$90</td></tr>
          <tr><th scope="row">Line 2 · Test</th><td>$40</td><td>$0</td></tr>
        </tbody>
      </table>
      <p>The account shows a $90 payment. A colleague wants to send the entire claim again.</p>
      <details>
        <summary>What would you check before resubmitting?</summary>
        <p>Start with the $40 test. The visit already shows a payment, and $0 alone does not explain what happened to the test. Find the adjustment amount and any remarks attached to line 2. Check whether the payer also issued a claim-level notice.</p>
        <p>If the payer shows a different service, compare the original submission with the received record. If the service matches, ask which decision or request remains open and check its deadline.</p>
        <div className="guide-question">
          <h4>Ask the payer</h4>
          <p>“{question}”</p>
          <CopyTextButton text={question} buttonLabel="Copy this question" />
        </div>
      </details>
      <Link href="/search">Look up the codes on your remittance</Link>
    </aside>
  );
}

export function GuideArticle({ slug }: { slug: string }) {
  const g = guide(slug);
  const comparison = guideCases.find(c => c.slug === g.slug);
  const url = origin + '/guides/' + g.slug;
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Investigation guides', path: '/guides' }, { name: g.title, path: '/guides/' + g.slug }];
  const publisher = { '@type': 'Organization', '@id': origin + '/#publisher', name: brand, url: origin + '/about' };
  const graph = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Article', '@id': url + '#article', url, mainEntityOfPage: url, headline: g.title, description: g.summary,
      inLanguage: 'en-US', author: publisher, publisher, citation: g.sourceLinks.map(s => s.url) },
    { '@type': 'BreadcrumbList', itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: origin + c.path })) }
  ] };
  const relatedGuides = followUps[g.slug].map(({ slug, finding }) => {
    const entry = guide(slug);
    return { entry, finding, question: entry.branches[finding - 1].finding };
  });

  return (
    <main id="main-content" tabIndex={-1} className="claim-article mx-auto max-w-4xl px-5 py-6 sm:py-10">
      <StructuredData data={graph} />
      <nav aria-label="Breadcrumb"><ol className="flex flex-wrap gap-x-2 gap-y-1 text-sm text-slate-600">
        {crumbs.map((c, i) => <li key={c.path} className={i === crumbs.length - 1 ? 'hidden sm:list-item' : undefined}>{i > 0 && <span aria-hidden="true" className="mr-2">/</span>}{i === crumbs.length - 1 ? <span aria-current="page">{c.name}</span> : <Link className="font-semibold text-navy-700 underline" href={c.path}>{c.name}</Link>}</li>)}
      </ol></nav>
      <h1 className="mt-5 text-3xl font-bold leading-tight text-navy-800 sm:text-4xl">{g.title}</h1>
      <p className="mt-2 text-lg text-slate-600">{g.summary}</p>
      <p className="mt-3 text-sm text-slate-500">By <Link href="/about" className="underline">DenialCodePro</Link> · <Link href="/methodology" className="underline">Editorial approach</Link> · Workflow updated {g.updatedOn ?? '27 October 2026'} · Fictional examples</p>

      <nav className="guide-start" aria-label="Choose where to start">
        <a href="#next-steps">Choose your next step <span aria-hidden="true">↓</span></a>
        {comparison && <a href="#compare-records">Compare two records</a>}
        {g.slug === remittanceExample.slug && <a href="#check-4">Read a remittance</a>}
        {g.slug === memberRequest.slug && <a href="#check-6">Member information requests</a>}
      </nav>

      <section id="first-check" tabIndex={-1} className="scroll-mt-24 mt-7 rounded-xl border border-emerald-200 bg-emerald-50 p-6">
        <h2 className="font-bold text-emerald-900">What to check first</h2>
        <p className="mt-2 text-emerald-900">{g.firstCheck}</p>
        <p className="mt-4 text-sm text-emerald-900">{g.scopeNote ?? 'This guide recommends investigation steps. It does not establish a payer requirement, deadline, appeal right, or permission to bill a patient.'}</p>
      </section>

      <nav aria-label="On this page" className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold text-navy-700">

        <a href="#detailed-checks" className="inline-flex min-h-11 items-center underline">Detailed checks</a>
        {g.recordFields?.length ? <a href="#deadline-record" className="inline-flex min-h-11 items-center underline">Deadline record</a> : null}
        <a href="#examples" className="inline-flex min-h-11 items-center underline">Examples</a>
        <a href="#sources" className="inline-flex min-h-11 items-center underline">Sources and limits</a>
      </nav>

      <section id="next-steps" tabIndex={-1} className="scroll-mt-24 mt-7">
        <h2 className="text-2xl font-bold text-navy-800">What matches your records?</h2>
        <p className="mt-3 text-slate-600">Choose a situation to see what to verify and what evidence to keep.</p>
        <nav aria-label="Find your situation" className="mt-4 rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
          <ul className="divide-y divide-slate-100">
            {g.branches.map((b, index) => (
              <li key={b.finding}>
                <a href={`#finding-${index + 1}`} className="flex min-h-11 items-start gap-3 rounded-lg px-3 py-3 font-semibold text-navy-700 underline decoration-slate-300 underline-offset-4 hover:bg-slate-50">
                  <span aria-hidden="true" className="shrink-0 text-slate-500">{index + 1}.</span>
                  <span>{b.finding}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-5 space-y-4">
          {g.branches.map((b, index) => (
            <article id={`finding-${index + 1}`} tabIndex={-1} key={b.finding} className="scroll-mt-24 rounded-xl border border-slate-200 bg-white p-6">
              <h3 className="finding-heading"><span aria-hidden="true">{index + 1}</span>{b.finding}</h3>
              <p className="mt-3 leading-relaxed text-slate-700">{b.action}</p>
              <div className="finding-evidence"><h4>Evidence to keep</h4><p>{b.keep}</p></div>
              <div className="mt-3 flex flex-wrap gap-x-5">
                <Link href={`/tools/evidence-checklist#from=${g.slug}&finding=${index + 1}`} className="inline-flex min-h-11 items-center font-semibold text-navy-700 underline">Build a checklist for this finding</Link>
                <a href="#next-steps" className=" inline-flex min-h-11 items-center text-sm font-semibold text-navy-700 underline">Choose a different finding</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {comparison && <CaseComparison item={comparison} />}

      <nav id="detailed-checks" tabIndex={-1} aria-label="Detailed checks" className="scroll-mt-24 mt-9 rounded-xl border border-slate-200 bg-slate-50 p-5">
        <h2 className="text-xl font-bold text-navy-800">Go to a detailed check</h2>
        <ul className="mt-3 space-y-1">
          {g.sections.map((s, index) => (
            <li key={s.title}><a href={`#check-${index + 1}`} className="inline-flex min-h-11 items-center py-2 font-semibold text-navy-700 underline">{s.title}</a></li>
          ))}
        </ul>
      </nav>
      {g.sections.map((s, index) => (
        <section id={`check-${index + 1}`} tabIndex={-1} className="scroll-mt-24 mt-9" key={s.title}>
          <h2 className="text-2xl font-bold text-navy-800">{s.title}</h2>
          {s.paragraphs.map(p => <p className="mt-4 leading-relaxed text-slate-700" key={p}>{p}</p>)}
          {remittanceExample.href === '/guides/' + g.slug + '#check-' + (index + 1) && <RemittanceExample />}
          {s.steps && (
            <ul className="mt-4 space-y-4">
              {s.steps.map(step => <li key={step.label} className="border-l-4 border-emerald-600 pl-4">
                <h3 className="font-semibold text-navy-800">{step.label}</h3>
                <p className="mt-1 leading-relaxed text-slate-700">{step.detail}</p>
              </li>)}
            </ul>
          )}
          {s.question && (
            <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-900">
              <h3 className="font-semibold">A question to ask the plan</h3>
              <p className="mt-2 leading-relaxed">“{s.question}”</p>
            </div>
          )}
          {s.note && <p className="mt-4 leading-relaxed text-slate-700">{s.note}</p>}
          {s.sourceUrls?.map(url => <p className="mt-3 text-sm" key={url}><a href={url} className="font-semibold text-navy-700 underline">Source: {g.sourceLinks.find(ref => ref.url === url)?.title}</a></p>)}
        </section>
      ))}

      {g.recordFields?.length ? (
        <section id="deadline-record" tabIndex={-1} className="scroll-mt-24 mt-9">
          <h2 className="text-2xl font-bold text-navy-800">Build your deadline record</h2>
          <p className="mt-3 text-slate-600">Use these checks in your approved work system. This page does not collect case information or calculate a deadline.</p>
          <dl className="mt-5 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
            {g.recordFields.map(row => <div key={row.field} className="grid gap-2 p-5 sm:grid-cols-[12rem_1fr]"><dt className="font-semibold text-navy-800">{row.field}</dt><dd className="leading-relaxed text-slate-700">{row.check}</dd></div>)}
          </dl>
        </section>
      ) : null}

      <section id="examples" tabIndex={-1} className="scroll-mt-24 mt-9">
        <h2 className="text-2xl font-bold text-navy-800">More fictional examples</h2>
        {g.examples.map(e => <article className="mt-5 rounded-xl border border-slate-200 bg-white p-6" key={e.title}><h3 className="font-bold text-navy-800">{e.title}</h3><p className="mt-3 text-slate-700"><strong className="block">What happened</strong> {e.facts}</p><p className="mt-3 text-slate-700"><strong className="block">How to read it</strong> {e.reasoning}</p><p className="mt-3 text-slate-700"><strong className="block">What to check next</strong> {e.action}</p></article>)}
      </section>

      <section id="sources" tabIndex={-1} className="scroll-mt-24 mt-9 border-t border-slate-200 pt-7">
        <h2 className="text-xl font-bold text-navy-800">Official references and limitations</h2>
        <p className="mt-3 text-sm text-slate-600">The linked references help locate applicable authority; they do not prescribe every editorial step above. Source pages checked {g.sourcesCheckedOn ?? '27 October 2026'}. Confirm the controlling requirement for the actual claim.</p>
        <ul className="mt-4 space-y-4">{g.sourceLinks.map(s => <li key={s.url}><a href={s.url} className="font-semibold text-navy-700 underline">{s.title}</a><p className="mt-1 text-sm text-slate-600">{s.scope}</p></li>)}</ul>
        <Link href="/tools/evidence-checklist" className="mt-7 inline-block rounded-lg bg-navy-800 px-5 py-3 font-semibold text-white">Build your evidence checklist</Link>
      </section>

      <section aria-labelledby="guide-feedback" className="mt-8 border-t border-slate-200 pt-6">
        <h2 id="guide-feedback" className="text-xl font-bold text-navy-800">Did you find your next step?</h2>
        <p className="mt-2 text-sm text-slate-600">Choose an answer to open an email draft. Leave out patient and claim details.</p>
        <ul className="mt-2 flex flex-wrap gap-x-5">{['Found my next step', 'Wrong payer or program', 'Next step unclear'].map(answer =>
          <li key={answer}><a className="inline-flex min-h-11 items-center font-semibold text-navy-700 underline" href={'mailto:denialcodepro@gmail.com?subject=' + encodeURIComponent(g.slug + ' — ' + answer)}>{answer}</a></li>
        )}</ul>
      </section>

      <nav aria-label="Related investigation guides" className="mt-10 border-t border-slate-200 pt-7">
        <h2 className="text-xl font-bold text-navy-800">Continue with a related guide</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {relatedGuides.map(({ entry, finding, question }) => (
            <Link key={entry.slug} href={`/guides/${entry.slug}#finding-${finding}`} className="rounded-xl border border-slate-200 bg-white p-5 hover:border-emerald-600">
              <span className="font-semibold text-navy-700 underline">{entry.title}</span>
              <span className="mt-2 block text-sm leading-relaxed text-slate-600">{question}</span>
            </Link>
          ))}
        </div>
      </nav>
    </main>
  );
}
