import { memberRequest, publicGuides } from './guides';
import { guideCases } from './guide-cases';

export const suggestedTopics = ['Claim rejection', 'Corrected claim', 'Appeal deadline', 'Workers’ comp', 'Coverage ended'];
const keywords: Record<string, string> = {
  'medicare-other-insurance-primary': 'coordination cob msp bcrc secondary',
  'trace-a-medical-records-request': 'adr adrs',
  'trace-a-duplicate-claim': 'duplicate duplicated duplicates twice double billed resend retransmission',
  'compare-a-prior-authorization-with-the-claim': 'authorization authorisation preauthorization precertification auth utn',
  'check-coverage-on-the-service-date': 'eligibility inactive terminated termination ended coverage enrollment reinstatement retroactive cobra',
  'workers-comp-medical-claim': 'workers compensation comp work injury occupational job adjuster carrier employer workplace accident',
  'find-the-claim-response': 'rejection rejected clearinghouse acknowledgement acknowledgment era eob remittance response transmission pending accepted status denied denial',
  'choose-a-correction-or-review': 'correction corrected resubmit resubmission replacement reconsideration appeal dispute review coding error processing reopening redetermination',
  'build-a-deadline-evidence-record': 'deadline deadlines timely filing late appeal receipt',
};
const stopWords = new Set(['a', 'an', 'the', 'my', 'is', 'was', 'has', 'have', 'to', 'for', 'of', 'and', 'or', 'how', 'do', 'i', 'with', 'what', 'claim', 'claims']);
// Missing-claim wording refers to tracing the original submission.
const missingClaim = /\b(?:(?:never received|did not receive|didn['’]?t receive|cannot find|can['’]?t find) (?:the |our |my |this |a )?claim|(?:claim|submission) (?:was |is )?(?:not (?:received|on file|found)|never received))\b/;
// Match what a notice asks for, never a bare role, identifier or adjustment code.
const memberPhrases = [
  /\b(?:member|patient|subscriber) (?:has |had )?(?:already )?(?:responded|replied|answered|returned the questionnaire)\b/,
  /\b(?:member|patient|subscriber) (?:did not|didn['’]?t|has not|hasn['’]?t) (?:respond|responded|reply|replied|answer)\b/,
  /\b(?:member|patient|subscriber) (?:questionnaire|(?:information|info) (?:requested|required|needed))\b/,
  /\b(?:information|info|response|reply) from (?:the )?(?:member|patient|subscriber)\b/,
  /\b(?:asks?|asked|asking) (?:the )?(?:member|patient|subscriber) (?:for (?:more |additional )?(?:information|info)|to respond)\b/,
];
function matchesMemberRequest(query: string) {
  const q = normalizeQuery(query).toLowerCase().replace(/\s+/g, ' ');
  return memberPhrases.some(pattern => pattern.test(q));
}
const generalDenialTerms = new Set(['denial', 'denied']);
export function normalizeQuery(query: string) { return query.trim().slice(0, 180); }
// Recognize the identifier format; only X12 confirms a particular entry exists.
function singleReference(input: string) {
  const q = input.replace(/^(?:DENIAL|ADJUSTMENT|REMARK) CODE\s*[:#]?\s*/, '').trim();
  const remark = /^(?:RARC\s*[-:]?\s*)?((?:MA|M|N)\d{1,4})$/.exec(q);
  if (remark) return { id: remark[1], label: 'remark code', source: 'Remittance Advice Remark Codes', url: 'https://x12.org/codes/remittance-advice-remark-codes' };
  const reason = /^(?:(?:CARC|CO|PR|OA|PI|CR)\s*[-:]?\s*)?(\d{1,3}|[ABPWY]\d{1,3})$/.exec(q);
  if (reason) return { id: reason[1], label: 'adjustment reason', source: 'Claim Adjustment Reason Codes', url: 'https://x12.org/codes/claim-adjustment-reason-codes' };
  return null;
}

// Parse a complete lookup expression. Never extract arbitrary numbers from a sentence.
export function codeReferences(query: string) {
  const lookup = normalizeQuery(query).toUpperCase().replace(/[–—‑]/g, '-')
    .replace(/[?!.]+$/, '').trim()
    .replace(/^(?:WHAT\s+(?:DOES|DO|IS|ARE)\s+|(?:MEANING OF|LOOK UP|EXPLAIN)\s+)/, '')
    .replace(/\s+(?:MEAN|MEANS|MEANING)$/, '')
    .replace(/\s+(?:(?:DENIAL|REMARK|ADJUSTMENT)\s+)?CODE(?: DESCRIPTION| MEANING)?$/, '').trim();
  const parts = lookup.split(/\s+(?:WITH|AND)\s+|\s*[,/+&]\s*/);
  const refs = parts.map(singleReference);
  if (refs.some(ref => !ref)) return [];
  return refs.filter((ref, i): ref is NonNullable<typeof ref> =>
    ref !== null && refs.findIndex(other => other?.id === ref.id && other.source === ref.source) === i);
}

export function codeReference(query: string) { return codeReferences(query)[0] ?? null; }
export function isCodeQuery(query: string) { return codeReferences(query).length > 0; }

const topicPhrases: Record<string, RegExp> = {
  'find-the-claim-response': missingClaim,
  'medicare-other-insurance-primary': /\b(?:coordination of benefits|payer order|other (?:plan|insurance|insurer)|another (?:plan|insurance|insurer)|pays? first|(?:insurer|insurance|payer) is primary)\b/,
  'trace-a-medical-records-request': /\b(?:medical records?|(?:additional |missing )?documentation request|records? (?:request|denial)|(?:missing|requested|sent|faxed|uploaded) (?:the )?records|records? (?:already sent|requested))\b/,
  'build-a-deadline-evidence-record': /\b(?:time limit|proof of filing)\b/,
};

// Only narrow, situation-specific searches jump straight to the comparison.
const comparisonPhrases: Record<string, RegExp> = {
  'trace-a-duplicate-claim': /\bduplicate (?:claim )?(?:denial )?(?:but )?(?:no payment|zero paid|unpaid)\b/,
  'build-a-deadline-evidence-record': /\b(?:clearinghouse (?:date|receipt) (?:vs|or) payer|which date counts for timely filing)\b/,
  'compare-a-prior-authorization-with-the-claim': /\bauthorization matches (?:but )?(?:claim )?(?:still )?denied\b/,
  'find-the-claim-response': /\b(?:unit counts? (?:differ|mismatch)|(?:payer )?received (?:fewer|different) units|billed vs allowed units)\b/,
  'choose-a-correction-or-review': /\b(?:wrong|incorrect) (?:service location|place of service)\b/,
  'check-coverage-on-the-service-date': /\b(?:last covered day|first uncovered day|coverage termination date)\b/,
  'medicare-other-insurance-primary': /\b(?:medicare (?:claim )?(?:still )?denied after (?:cob|insurance) (?:update|correction)|cob updated (?:but )?medicare (?:still )?denied)\b/,
  'trace-a-medical-records-request': /\b(?:adr missing (?:a )?page|signed order missing from (?:the )?packet)\b/,
  'workers-comp-medical-claim': /\bworkers comp (?:case|claim) (?:still )?pending\b/,
};
function matchingCase(query: string) {
  const fold = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const q = fold(normalizeQuery(query));
  return guideCases.find(item => fold(item.title) === q || comparisonPhrases[item.slug]?.test(q));
}

// A request to retain, obtain or release records has a different audience and workflow.
export function isRecordsAccessQuestion(query: string) {
  const q = normalizeQuery(query).toLowerCase();
  return /\brecords?\b/.test(q) &&
    /\b(?:retention|retain|release fee|copy fees?|right of access|request my|obtain my|get my|how long (?:to |(?:should|must) (?:i|we) )?keep)\b/.test(q);
}

export function searchGuides(query: string) {
  const q = normalizeQuery(query).toLowerCase();
  if (!q || isCodeQuery(q) || isRecordsAccessQuestion(q)) return [];
  const terms = Array.from(new Set(q.split(/[^a-z0-9]+/).filter(t => t.length > 1 && !stopWords.has(t))));
  if (!terms.length) return [];
  // "Denied" can describe almost any issue. Use the specific words when supplied.
  const specificTerms = terms.filter(term => !generalDenialTerms.has(term));
  const topicTerms = specificTerms.length ? specificTerms : terms;
  const memberMatch = matchesMemberRequest(q);
  const comparison = matchingCase(q);
  return publicGuides.map(guide => {
    const tags = new Set((keywords[guide.slug] || '').split(' '));
    const phraseMatch = topicPhrases[guide.slug]?.test(q) ||
      (guide.slug === memberRequest.slug && memberMatch);
    const score = topicTerms.reduce((sum, term) => sum + (tags.has(term) ? 4 : 0), phraseMatch ? 12 : 0);
    const exactTitle = guide.title.toLowerCase().includes(q) && topicTerms.length >= 2;
    return { guide, score: score + (exactTitle ? 6 : 0) + (comparison?.slug === guide.slug ? 16 : 0) };
  }).filter(r => r.score > 0).sort((a, b) => b.score - a.score).map(r => r.guide);
}

// Use the same destination in the type-ahead list and submitted search.
export function searchGuideLinks(query: string) {
  const guides = query ? searchGuides(query) : publicGuides;
  const memberMatch = matchesMemberRequest(query);
  const comparison = matchingCase(query);
  return guides.map(({ slug, title, summary }) => {
    if (slug === memberRequest.slug && memberMatch) return memberRequest;
    if (comparison?.slug === slug) {
      return { slug, title: 'Fictional case · ' + comparison.title, summary: comparison.records.map(([, detail]) => detail).join(' · '), href: '/guides/' + slug + '#compare-records' };
    }
    return { slug, title, summary, href: '/guides/' + slug };
  });
}
