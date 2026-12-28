'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Files } from 'lucide-react';
import { TopicIcon } from '../components/TopicIcon';
import type { GuideCase } from '../../lib/public/guide-cases';

type Card = Pick<GuideCase, 'slug' | 'group' | 'hint'> & { title: string; example: string };
type Filter = 'All guides' | Card['group'];
const filters: Filter[] = ['All guides', 'Claim decisions', 'Coverage', 'Evidence & deadlines'];

export function GuideDirectory({ cards }: { cards: Card[] }) {
  const [selected, setSelected] = useState<Filter>('All guides');
  const visible = selected === 'All guides' ? cards : cards.filter(card => card.group === selected);

  return (
    <section aria-label="Guides by topic" className="directory-browse">
      <div className="directory-bar">
        <div role="group" aria-label="Filter guides by topic" className="directory-filters">
          {filters.map(filter => (
            <button key={filter} type="button" aria-pressed={selected === filter}
              aria-controls="guide-list" onClick={() => setSelected(filter)}>{filter}</button>
          ))}
        </div>
        <p role="status" aria-atomic="true">{visible.length} {visible.length === 1 ? 'guide' : 'guides'}</p>
      </div>
      <ul className="directory-grid" id="guide-list">
        {visible.map(card => {
          const href = '/guides/' + card.slug;
          return (
            <li key={card.slug} data-group={card.group}>
              <Link href={href} className="directory-guide" aria-labelledby={'heading-' + card.slug}>
                <TopicIcon slug={card.slug} />
                <ArrowUpRight className="directory-arrow" size={19} aria-hidden="true" />
                <h2 id={'heading-' + card.slug}>{card.title}</h2>
                <p>{card.hint}</p>
              </Link>
              <Link className="directory-example" href={href + '#compare-records'}>
                <Files size={17} aria-hidden="true" />
                <span><span className="sr-only">Fictional example. </span>{card.example}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
