import {
  ArrowRightLeft, Briefcase, CalendarDays, ClipboardCheck, Clock, Copy,
  FileSearch, FileText, FolderOpen, ShieldCheck,
} from 'lucide-react';

const topicIcons: Record<string, typeof FileSearch> = {
  'trace-a-duplicate-claim': Copy,
  'build-a-deadline-evidence-record': Clock,
  'compare-a-prior-authorization-with-the-claim': ShieldCheck,
  'find-the-claim-response': FileSearch,
  'choose-a-correction-or-review': ClipboardCheck,
  'check-coverage-on-the-service-date': CalendarDays,
  'medicare-other-insurance-primary': ArrowRightLeft,
  'trace-a-medical-records-request': FolderOpen,
  'workers-comp-medical-claim': Briefcase,
};

export function TopicIcon({ slug }: { slug: string }) {
  const Icon = topicIcons[slug] ?? FileText;
  return <span className="claim-icon"><Icon size={21} aria-hidden="true" /></span>;
}
