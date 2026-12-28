// Original, fictional pairs. Finding numbers refer to the guide's existing one-based anchors.
export type GuideCase = {
  slug: string;
  topic: string;
  group: 'Claim decisions' | 'Coverage' | 'Evidence & deadlines';
  hint: string;
  title: string;
  records: [[string, string], [string, string]];
  reading: string;
  ask: string;
  finding: number;
};

export const guideCases: GuideCase[] = [
  {
    slug: 'trace-a-duplicate-claim',
    group: 'Claim decisions',
    topic: 'Duplicate claim',
    hint: 'Trace the original claim and see what happened to the payment.',
    title: 'A duplicate denial, but no payment',
    records: [
      ['May 8 · Original claim', 'Processed with $0 paid'],
      ['May 12 · Second submission', 'Denied as a duplicate'],
    ],
    reading: 'The second decision tells you why the second bill stopped. To explain the zero payment, find the first remittance and read the adjustments on that service line. Check the amounts against the office posting before sending anything again.',
    ask: 'Which earlier claim and line did you match, and how was the allowed amount allocated on that line?',
    finding: 1,
  },
  {
    slug: 'build-a-deadline-evidence-record',
    group: 'Evidence & deadlines',
    topic: 'Timely filing & appeals',
    hint: 'Find the event that starts the clock and the receipt that matters.',
    title: 'Which date proves timely filing?',
    records: [
      ['April 4 · Clearinghouse', 'File accepted for transmission'],
      ['April 8 · Payer', 'Claim appears in the portal'],
    ],
    reading: 'In this example, the office has confirmed the filing rule and the service date that starts the clock. The missing fact is when the payer received this submission. A clearinghouse handoff and the first day a claim is visible are different events. Request the timestamp and reference the rule calls for. Escalate promptly if time is short.',
    ask: 'For this filing requirement, which event counts as receipt, and where can we find that event for this submission?',
    finding: 1,
  },
  {
    slug: 'compare-a-prior-authorization-with-the-claim',
    group: 'Evidence & deadlines',
    topic: 'Prior authorization',
    hint: 'Compare the approved service, date and tracking number with the denial.',
    title: 'Authorization matches. Why a denial?',
    records: [
      ['Authorization letter', 'Service and date affirmed'],
      ['Received claim', 'Same tracking number, line denied'],
    ],
    reading: 'In this Original Medicare hospital outpatient example, all three items match. Read the reason on the denied line and identify any requirement the authorization did not address. Check the decision’s review instructions while you investigate.',
    ask: 'Which requirement led to the line denial after you matched the authorization, and what evidence would address it?',
    finding: 4,
  },
  {
    slug: 'find-the-claim-response',
    group: 'Claim decisions',
    topic: 'Claim status & rejections',
    hint: 'Separate a file receipt, a rejection and a payer decision.',
    title: 'Two different unit counts',
    records: [
      ['Saved outbound claim', 'Two units on the service line'],
      ['Payer’s received record', 'One unit on the same line'],
    ],
    reading: 'Verify the claim version and line reference first. A portal may show the units allowed rather than the units received. Ask which field you are seeing. If the received quantity really differs, trace the transmission before editing the claim.',
    ask: 'Can you confirm the submitted unit count you received, separately from the units you allowed?',
    finding: 5,
  },
  {
    slug: 'choose-a-correction-or-review',
    group: 'Claim decisions',
    topic: 'Correction or appeal',
    hint: 'Decide which discrepancy needs a correction or a review.',
    title: 'A decision for the wrong location?',
    records: [
      ['Claim and service record', 'Both show the office location'],
      ['Payment explanation', 'A facility rule was applied'],
    ],
    reading: 'Find out whether the payer received the office location and used it when pricing the line. If the billed detail is accurate, changing it could obscure the issue. Check any separate review deadline while a processing inquiry is open.',
    ask: 'Which service location did you receive and which location did you use when applying this rule?',
    finding: 3,
  },
  {
    slug: 'check-coverage-on-the-service-date',
    group: 'Coverage',
    topic: 'Coverage & eligibility',
    hint: 'Check the plan, member and coverage period for the actual visit.',
    title: 'Was June 30 a covered day?',
    records: [
      ['Employer plan record', 'Termination date listed as June 30'],
      ['Claim response', 'June 30 visit outside coverage'],
    ],
    reading: 'The term “termination date” can leave the boundary unclear. Obtain the first and last covered dates for this member and plan. Match the dates to the exact service line and ask the plan to reconcile any difference with the administrator’s record.',
    ask: 'Was June 30 the last covered day or the first uncovered day, and what interval did claims processing use?',
    finding: 5,
  },
  {
    slug: 'medicare-other-insurance-primary',
    group: 'Coverage',
    topic: 'Medicare payer order',
    hint: 'Separate an insurance record update from a claim decision.',
    title: 'The policy changed. Did the claim?',
    records: [
      ['August 3 · Claim decision', 'Another insurer listed as primary'],
      ['August 12 · Coverage record', 'Other policy end date corrected'],
    ],
    reading: 'The correction happened after the claim decision. Look for a newer decision on the same line. If none appears, ask the Medicare claims office about the next step. Keep the original decision and watch its review deadline.',
    ask: 'Has this claim been processed since the coverage correction, or does the provider need to make a separate request?',
    finding: 4,
  },
  {
    slug: 'trace-a-medical-records-request',
    group: 'Evidence & deadlines',
    topic: 'Medical records requests',
    hint: 'Match the request to the packet, delivery receipt and open items.',
    title: 'A packet arrived with a page missing',
    records: [
      ['Hospital transmission log', 'Twelve pages delivered'],
      ['Reviewer’s message', 'Signed order still missing'],
    ],
    reading: 'A page count cannot identify the signed order. Open the exact packet that left the office, locate the requested date and signature, and compare the page with the reviewer’s list. Check the response window and the approved channel before sending more records.',
    ask: 'Which dated item is still missing, and how should a response be linked to the open request?',
    finding: 3,
  },
  {
    slug: 'workers-comp-medical-claim',
    group: 'Coverage',
    topic: 'Workers’ compensation',
    hint: 'Check which services the injury carrier actually reviewed.',
    title: 'A case number with no service decision',
    records: [
      ['Carrier acknowledgment', 'Injury case opened'],
      ['Health plan message', 'Asks about an imaging visit'],
    ],
    reading: 'Match the imaging service and date to the injury case. The acknowledgment identifies the case but leaves the status of that particular visit unclear. Ask for a service-specific answer and check each payer’s deadlines while the question is open.',
    ask: 'Has the carrier reviewed this imaging service for this date, and can you identify the written decision or outstanding item?',
    finding: 2,
  },
];
