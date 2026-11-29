'use client';
import Link from 'next/link';
import type { ChecklistGuides } from '../../../lib/public/guides';
import { useState, useSyncExternalStore } from 'react';
import { buildEvidenceChecklist, initialEvidenceState, type EvidenceState } from '../../../lib/v3/evidence-checklist';

function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
}
const readFragment = () => window.location.hash;
const serverFragment = () => '';

function findContext(guides: ChecklistGuides, fragment: string) {
  const match = /^#from=([a-z0-9-]+)&finding=([1-9][0-9]?)$/.exec(fragment);
  if (!match) return null;
  const guide = guides.find(g => g.slug === match[1]);
  const branch = guide?.branches[Number(match[2]) - 1];
  if (!guide || !branch) return null;
  return { branch, title: guide.title, href: `/guides/${guide.slug}#finding-${match[2]}` };
}

export function EvidenceChecklist({ guides, sourceFragment }: { guides: ChecklistGuides; sourceFragment?: string }) {
  const fragment = useSyncExternalStore(subscribe, readFragment, serverFragment);
  const context = findContext(guides, sourceFragment ?? fragment);
  return <ChecklistForm key={context?.href ?? 'standalone'} context={context} />;
}

function ChecklistForm({ context }: { context: ReturnType<typeof findContext> }) {
  const [state, setState] = useState<EvidenceState>({ ...initialEvidenceState, ...context?.branch.evidence });
  const [applyFinding, setApplyFinding] = useState(Boolean(context));
  const [result, setResult] = useState<string[] | null>(null);
  const change = (update: Partial<EvidenceState>) => {
    setState(s => ({ ...s, ...update })); setResult(null);
    const preset = context?.branch.evidence;
    if (preset && (Object.keys(update) as (keyof EvidenceState)[]).some(key => preset[key] && preset[key] !== update[key])) {
      setApplyFinding(false);
    }
  };
  const nextGuide = state.stage === 'adjudicated'
    ? { path: '/guides/choose-a-correction-or-review#next-steps', label: 'Compare the correction and review routes' }
    : state.stage === 'front'
      ? { path: '/guides/find-the-claim-response#finding-2', label: 'Trace a front-end rejection' }
      : { path: '/guides/find-the-claim-response#first-check', label: 'Identify the response you received' };
  const selectClass = 'mt-2 block w-full rounded-lg border border-slate-400 bg-white p-3 text-slate-900';
  return <div className="mt-8 grid gap-6 md:grid-cols-2">
    {context && <aside className="rounded-xl border border-emerald-200 bg-emerald-50 p-5 md:col-span-2">
      <h2 className="font-bold text-emerald-900">{applyFinding ? 'Your selected finding' : 'Guide you came from'}</h2>
      <p className="mt-2">{context.branch.finding}</p>
      {applyFinding && <p className="mt-2 text-sm">Only facts established by this finding are selected below. Check each answer before building your list.</p>}
      <Link href={context.href} className="mt-2 inline-block font-semibold text-navy-700 underline">Return to this finding in “{context.title}”</Link>
    </aside>}
    <form onSubmit={e => { e.preventDefault(); setResult(buildEvidenceChecklist(state)); }} className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 print:hidden">
      <label className="block font-medium" htmlFor="evidence-stage">Response type<select id="evidence-stage" className={selectClass} value={state.stage} onChange={e => change({ stage: e.target.value as EvidenceState['stage'] })}><option value="unknown">Not established</option><option value="front">Front-end response / rejection</option><option value="adjudicated">Adjudicated claim / remittance</option></select></label>
      <label className="block font-medium" htmlFor="evidence-scope">Applicable payer, product, and requirement<select id="evidence-scope" className={selectClass} value={state.scope} onChange={e => change({ scope: e.target.value as EvidenceState['scope'] })}><option value="unknown">Missing or uncertain</option><option value="known">Identified for this claim</option></select></label>
      <label className="block font-medium" htmlFor="evidence-finding">Comparison with the source record<select id="evidence-finding" className={selectClass} value={state.finding} onChange={e => change({ finding: e.target.value as EvidenceState['finding'] })}><option value="unknown">Not compared or conflicting evidence</option><option value="discrepancy">Documented data discrepancy</option><option value="accurate">Reported data appears accurate</option></select></label>
      <button className="rounded-lg bg-navy-800 px-4 py-3 font-semibold text-white" type="submit">Build checklist</button>{' '}
      <button className="rounded-lg border border-slate-300 px-4 py-3" type="button" onClick={() => { setState(initialEvidenceState); setResult(null); setApplyFinding(false); }}>Reset</button>
    </form>
    <section aria-live="polite" aria-atomic="true" className="rounded-xl border border-slate-200 bg-white p-6">
      <h2 className="text-xl font-bold text-navy-800">Your investigation checklist</h2>
      {result ? <>{context && applyFinding && <p className="mt-4 text-slate-700"><strong>Evidence for your finding. </strong>{context.branch.keep}</p>}<ol className="mt-4 list-decimal space-y-4 pl-5 text-slate-700">{result.map(step => <li key={step}>{step}</li>)}</ol><Link className="mt-5 inline-block font-semibold text-navy-700 underline" href={nextGuide.path}>{nextGuide.label}</Link></> : <p className="mt-4 text-slate-600">Choose your answers and build a checklist. Unknown is a valid answer. Changing an answer clears the previous result.</p>}
    </section>
  </div>;
}
