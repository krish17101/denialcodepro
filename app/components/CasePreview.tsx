'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Files } from 'lucide-react';
import type { GuideCase } from '../../lib/public/guide-cases';

type Preview = Pick<GuideCase, 'slug' | 'title' | 'records'>;

// Visitors control the example. It never advances while someone is reading.
export function CasePreview({ cases }: { cases: Preview[] }) {
  const [index, setIndex] = useState(0);
  const current = cases[index];
  const move = (by: number) => setIndex(i => (i + by + cases.length) % cases.length);

  return (
    <aside className="case-deck" aria-label="Fictional claim examples">
      <div className="case-sheet">
        <div className="case-controls">
          <span><Files size={18} aria-hidden="true" /> Fictional case</span>
          <div className="case-pages">
            <button type="button" aria-label="Previous example" onClick={() => move(-1)}>
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <span aria-hidden="true">{index + 1} / {cases.length}</span>
            <button type="button" aria-label="Next example" onClick={() => move(1)}>
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
        <div aria-live="polite" aria-atomic="true">
          <span className="sr-only">Example {index + 1} of {cases.length}</span>
          <h2>{current.title}</h2>
          <dl className="case-trail">
            {current.records.map(([record, detail]) => (
              <div key={record}><dt>{record}</dt><dd>{detail}</dd></div>
            ))}
          </dl>
          <Link href={'/guides/' + current.slug + '#compare-records'} className="case-answer">
            See what to check <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </aside>
  );
}
