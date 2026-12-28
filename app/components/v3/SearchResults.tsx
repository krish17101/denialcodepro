import Link from 'next/link';
import { memberRequest, remittanceExample } from '../../../lib/public/guides';
import { searchParts, isRecordsAccessQuestion, searchGuideLinks } from '../../../lib/public/search';

const noticeLinks = [
  { text: 'The plan needs information from the member, or the member already replied.', href: memberRequest.href },
  { text: 'I have an acknowledgment and am still waiting for a decision.', href: '/guides/find-the-claim-response#finding-3' },
  { text: 'The payer used different information than we submitted.', href: '/guides/choose-a-correction-or-review#finding-3' },
  { text: 'The notice gives a time limit and I need its starting date.', href: '/guides/build-a-deadline-evidence-record#finding-2' },
  { text: 'The health plan asks whether this service was for a work injury.', href: '/guides/workers-comp-medical-claim#first-check' },
  { text: 'The payer says this service duplicates an earlier claim.', href: '/guides/trace-a-duplicate-claim#first-check' },
  { text: 'We have an authorization letter for a denied hospital outpatient claim.', href: '/guides/compare-a-prior-authorization-with-the-claim#first-check' },
  { text: 'Medicare lists another insurer as primary.', href: '/guides/medicare-other-insurance-primary#first-check' },
  { text: 'The reviewer is still asking for medical records.', href: '/guides/trace-a-medical-records-request#first-check' },
  { text: 'The plan says coverage ended before this visit.', href: '/guides/check-coverage-on-the-service-date#first-check' },
];

export function SearchResults({ query }: { query: string }) {
  const { refs, words } = searchParts(query);
  const results = searchGuideLinks(query);
  const needsDirection = Boolean(query) && results.length === 0;
  const recordsAccess = isRecordsAccessQuestion(words);
  let heading = 'Browse the available guides';
  if (refs.length) heading = words ? 'Code references and notice wording' : 'Look up ' + query.trim() + ' on the remittance';
  else if (query) heading = needsDirection ? 'No matching guide found' : 'Guides related to “' + query + '”';

  return <section aria-labelledby="results-heading">
    <h2 id="results-heading" tabIndex={-1} className="break-words text-2xl font-bold text-navy-800">{heading}</h2>
    {refs.length > 0 && <div className="remit-lookup">
      <p>Match the identifiers to the same claim or service line. Check the dates and notes in each official list.</p>
      <ul>
        {refs.map(ref => (
          <li key={ref.source + ref.group + ref.id}>
            {ref.group && <a href="https://x12.org/codes/claim-adjustment-group-codes" referrerPolicy="no-referrer">
              Group <strong>{ref.group}</strong>
            </a>}
            <a href={ref.url} referrerPolicy="no-referrer">
              {ref.label === 'remark code' ? 'Remark (RARC)' : 'Reason (CARC)'} <strong>{ref.id}</strong>
            </a>
          </li>
        ))}
      </ul>
      <p>Each link opens an X12 list. Use Find on the page to check the identifier. <Link href={remittanceExample.href}>See a two-line remittance example</Link>.</p>
    </div>}
    {needsDirection ? <>
      <p className="my-4 text-slate-600">
        {recordsAccess
          ? 'Our records guide covers a Medicare reviewer asking a provider for documentation. We do not yet have a guide to retaining records or obtaining personal copies.'
          : refs.length > 0
            ? <>{words && 'No guide matched the extra wording. '}Choose a guide using your notice. These are possible starting points, not an interpretation of that code.</>
            : 'We have no guide matching that search. Choose a statement below if it describes your notice.'}
      </p>
      <h3 className="mt-5 text-lg font-bold text-navy-800">What does your notice say?</h3>
      <ul className="mt-2 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white px-5">
        {noticeLinks.map(link => <li key={link.href}><Link className="block py-3 font-semibold text-navy-700 underline" href={link.href}>{link.text}</Link></li>)}
      </ul>
    </> : <>
      <p className="my-4 text-slate-600">{refs.length
        ? <>Guide matches use only the words “{words}”. Check the code separately above.</>
        : 'Choose the guide or example that best matches the response you received.'}</p>
      <ul className="space-y-4">{results.map(g => <li key={g.slug}>
        <Link href={g.href} aria-labelledby={'result-' + g.slug} aria-describedby={'summary-' + g.slug}
          className="block rounded-xl border border-slate-200 bg-white p-5 hover:border-emerald-700 focus-visible:outline-offset-4">
          <span id={'result-' + g.slug} className="block font-bold text-navy-800 underline">{g.title}</span>
          <span id={'summary-' + g.slug} className="mt-2 block text-slate-600">{g.summary}</span>
        </Link>
      </li>)}</ul>
    </>}
    <p className="mt-6 text-slate-600">Still unsure which record you have? <Link href="/tools/evidence-checklist" className="font-semibold text-navy-700 underline">Build an evidence checklist</Link>.</p>
  </section>;
}
