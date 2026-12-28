import type { EvidenceState } from '../v3/evidence-checklist';

/** Original editorial workflows. No official code descriptions or proprietary tables. */
export type PublicGuide = {
 slug: string; title: string; summary: string; firstCheck: string;
 updatedOn?: string; sourcesCheckedOn?: string; scopeNote?: string;
 recordFields?: { field: string; check: string }[];
 sections: {
   title: string; paragraphs: string[]; sourceUrls?: string[];
   steps?: { label: string; detail: string }[]; question?: string; note?: string;
 }[];
 branches: { finding: string; action: string; keep: string; evidence?: Partial<EvidenceState> }[];
 examples: { title: string; facts: string; reasoning: string; action: string }[];
 sourceLinks: { title: string; url: string; scope: string }[];
};
export const publicGuides: PublicGuide[] = [
 {
  "slug": "find-the-claim-response",
  "title": "Claim rejection, pending status or denial?",
  "summary": "Read a claim response or remittance advice. Match the service line, check for a missing reply and identify the next record to request.",
  "firstCheck": "Open the actual response, not just the account status. Match its sender and claim reference to the submission you sent. Read whether it identifies a rejection, a pending item, or a decision on a particular claim or line.",
  "updatedOn": "28 December 2026",
  "sourcesCheckedOn": "27 December 2026",
  "scopeNote": "The steps below are editorial investigation recommendations. The CMS facts are labeled for Original Medicare fee-for-service; other payers need their own instructions. This page does not interpret an adjustment code, establish a deadline or appeal right, or authorize patient billing.",
  "branches": [
    {
      "finding": "You cannot match the response to a submission, or two responses conflict.",
      "action": "Ask the sender which submission and claim or line the message describes. Compare the references, dates and service details in your approved system. If the records still conflict, ask the clearinghouse or payer to trace the specific submission before choosing a correction.",
      "keep": "Both responses, outbound submission references, the conflicting details and the trace or contact reference."
    },
    {
      "finding": "The response identifies a submission error or rejection.",
      "evidence": {"stage": "front"},
      "action": "Find the exact field or requirement cited. Compare the saved outbound claim with the documented service and the receiver’s instructions. Correct only a confirmed error, then follow that receiver’s submission method. If the reported data is accurate or the message is vague, request clarification rather than changing a value to get past the edit.",
      "keep": "Full rejection message, original claim, evidence for any correction, applicable instructions and the next acknowledgment."
    },
    {
      "finding": "You have an acknowledgment or a pending status, but no matching payment decision.",
      "action": "Find out what the acknowledgment actually accepted. Check the payer’s current claim status and any request for information. Ask what remains outstanding, who must act and which timing rule applies. Do not treat acceptance as payment approval or send another unchanged claim merely because payment has not appeared.",
      "keep": "Acknowledgment, current status and retrieval date, any information request, response evidence and follow-up owner."
    },
    {
      "finding": "A remittance or decision identifies the affected claim or service line.",
      "evidence": {"stage": "adjudicated"},
      "action": "Read the full explanation for that item and compare the reported claim with the source record. A documented reporting error points toward the payer’s correction process; accurate data with a disputed decision calls for investigating the applicable review route. Confirm who may request it and the governing deadline before acting.",
      "keep": "Item-level decision, reported data, supporting records, dated payer rule and the requirements for the selected route."
    },
    {
      "finding": "The outbound claim and the payer’s received record show different values.",
      "evidence": {"finding": "discrepancy"},
      "action": "First confirm they are the same submission and the same field. Ask the clearinghouse or payer to trace the difference. Once its cause is established, confirm who must correct it and how. Do not alter an accurate source record to match an unexplained received value.",
      "keep": "Source record, saved outbound version, received version and trace findings. These are comparison records, not automatic proof of payer error."
    }
  ],
  "sections": [
    {
      "title": "1. Build a record of this submission",
      "paragraphs": [
        "In your organization’s approved system, record the payer and product, sender of each response, submission reference, payer claim reference if available, service dates, and affected line or item. Keep the submitted version of the claim beside the response. A current billing screen may show edits made after transmission.",
        "Label each date by its event: service, sending, acknowledgment, notice or receipt. Do not collapse them into one “claim date.” Keep patient details out of this website’s search and contact messages. If a deadline may be close, escalate the uncertainty promptly; do not assume a phone inquiry extends it."
      ]
    },
    {
      "title": "2. Know what the Medicare response tells you",
      "paragraphs": [
        "For Original Medicare fee-for-service, CMS describes submission checks followed by coverage and payment checks. Passing an earlier check does not establish the result of the later ones. The response needs to be read for the actual error or decision, rather than treating “sent” as “approved.”"
      ],
      "sourceUrls": [
        "https://www.cms.gov/medicare/coding-billing/electronic-billing/electronic-healthcare-claims"
      ]
    },
    {
      "title": "3. Look up status when the outcome is missing",
      "paragraphs": [
        "For Medicare Administrative Contractor claims, CMS lists provider portals, telephone status systems and electronic claim-status inquiries as options; direct data entry is available to some providers. Use a supported channel to locate the claim. For another payer, confirm its own status process.",
        "Useful questions are: “Can you locate this submission? What stage is it at? Is an action required from us? Which written instruction and deadline apply?” If the payer cannot locate it, reconcile routing and transmission evidence with the submitter before deciding whether a new submission is appropriate."
      ],
      "sourceUrls": [
        "https://www.cms.gov/medicare/coding-billing/electronic-billing/claim-status-request-response"
      ]
    },
    {
      "title": "4. How to read a Medicare remittance advice",
      "paragraphs": [
        "Start with the service date and line you need to explain. One Medicare remittance can cover several claims. Match the line to the submitted service, then read any adjustments on that line and the claim as a whole.",
        "On an electronic remittance advice (ERA), the group code indicates how the payer assigned financial responsibility. The claim adjustment reason code (CARC) explains an adjustment. A remittance advice remark code (RARC) can add context. Read them together before deciding what to ask.",
        "If a difference appears only in the provider balance (PLB), check the provider-level entry separately. The deposit total alone cannot tell you which claim to change. Confirm any patient responsibility against the full decision and applicable rules before billing."
      ],
      "sourceUrls": [
        "https://www.cms.gov/medicare/coding-billing/electronic-billing/health-care-payment-remittance-advice"
      ]
    },
    {
      "title": "5. Close the loop after taking action",
      "paragraphs": [
        "Check that the next response refers to the intended submission and addresses the problem you investigated. Keep the original, any supported change, the chosen process and the outcome together. Acceptance of a corrected submission is a checkpoint, not a promised payment.",
        "To reduce repeat work, give each unresolved case an owner and a follow-up date based on the applicable instructions. Track transmission problems separately from disputed payment decisions. If the same discrepancy recurs, have the responsible billing or system team examine its cause before changing an entire queue."
      ]
    },
    {
      "title": "6. What if the member already answered the plan’s request?",
      "paragraphs": [
        "Put the request and the reply receipt side by side in your approved system. Match the reference, the person asked to reply and the item requested. A receipt for one item can leave a second request open."
      ],
      "steps": [
        {
          "label": "The member sent a reply",
          "detail": "Check when and how they replied. Ask the plan whether it received that reply, matched it to this request and still needs anything from the member. If a receipt has no reference, ask the plan to trace it before asking the member to repeat the work."
        },
        {
          "label": "The office has a separate request",
          "detail": "Read what the plan asked the provider to supply. Check the office’s own submission receipt against that item and the response method on the notice. Give any unresolved task an owner and a follow-up date."
        },
        {
          "label": "The status is unclear or a decision arrived",
          "detail": "Ask which request remains open and which written deadline applies. Read any decision for the affected service separately. Do not assume that an inquiry extends a deadline or that the member owes the balance."
        }
      ],
      "question": "Which request is still open, who needs to answer it, and which reply have you already matched to it?",
      "note": "For Original Medicare, the Medicare Secondary Claim Development Questionnaire asks about other insurance. CMS directs questions about completing it to the Benefits Coordination & Recovery Center. For the status of a specific claim, use the Medicare Administrative Contractor’s claim channels. Other plans have their own instructions.",
      "sourceUrls": [
        "https://www.cms.gov/medicare/coordination-benefits-recovery/beneficiary-services/reporting-other-health-insurance",
        "https://www.cms.gov/medicare/coordination-benefits-recovery/provider-services"
      ]
    }
  ],
  "examples": [
    {
      "title": "Fictional example • One reply, two requests",
      "facts": "On Monday a member completed an other-insurance questionnaire and received a confirmation for request A. On Thursday the portal still showed “information needed” on the same claim.",
      "reasoning": "The biller compared the notice references. Request A was addressed to the member. Request B asked the office for a report. Monday’s confirmation covered only A.",
      "action": "The plan confirmed A was complete. The office checked its own receipt for B and asked the plan to trace it against that reference. The biller recorded the contact reference and checked the response deadline before setting a reminder."
    },
    {
      "title": "Fictional example: a rejection and a remittance on one account",
      "facts": "An account contains a Monday remittance for one service date and a Tuesday rejection for a different submission. The dashboard gives the account one overall status.",
      "reasoning": "The dashboard label is not enough to identify which submission needs attention. The dates and references point to two separate items.",
      "action": "Match each message to its own outbound claim. Investigate the Tuesday rejection’s stated problem and follow its receiver’s instructions if an error is confirmed. Review the Monday decision separately only if there is a dispute. Keep both records; this example establishes no payment or appeal entitlement."
    },
    {
      "title": "Fictional example: an accepted file with no decision found",
      "facts": "The clearinghouse shows a file as accepted. The biller has not found a payer decision for one claim in that file.",
      "reasoning": "The label does not establish what the payer accepted or whether it decided that claim. A missing decision is a reason to trace status, not evidence of a denial.",
      "action": "Retrieve the claim-specific response and check payer status using the correct reference. If it is pending, identify outstanding requests and follow-up instructions. If it cannot be found, reconcile routing with the clearinghouse. Preserve the acceptance message, status result and trace record before choosing a submission route."
    }
  ],
  "sourceLinks": [
    {
      "title": "CMS: Electronic Health Care Claims",
      "url": "https://www.cms.gov/medicare/coding-billing/electronic-billing/electronic-healthcare-claims",
      "scope": "Original Medicare FFS. Locator: “How Electronic Claims Submission Works.” Page modified 25 August 2026; checked 27 December 2026. Supports the distinction between submission checks and later coverage/payment checks, not a universal correction procedure."
    },
    {
      "title": "CMS: Claim Status Request and Response",
      "url": "https://www.cms.gov/medicare/coding-billing/electronic-billing/claim-status-request-response",
      "scope": "Medicare Administrative Contractor status inquiries. Locator: opening list of provider options. Page modified 10 September 2024; checked 27 December 2026. Does not set a follow-up interval or establish receipt of a particular claim."
    },
    {
      "title": "CMS: Health Care Payment and Remittance Advice",
      "url": "https://www.cms.gov/medicare/coding-billing/electronic-billing/health-care-payment-remittance-advice",
      "scope": "Medicare remittance information. Locator: “Electronic Remit Advice (ERA) and Standard Paper Remit (SPR),” opening paragraphs. Page modified 10 September 2024; checked 27 December 2026. Supports item-level investigation; does not determine this reader’s payment or patient liability."
    },
    {
      "title": "CMS guidance on reporting other health insurance",
      "url": "https://www.cms.gov/medicare/coordination-benefits-recovery/beneficiary-services/reporting-other-health-insurance",
      "scope": "The Medicare Secondary Claim Development Questionnaire section explains its purpose and where to get help completing it. This example concerns Medicare coordination of benefits."
    },
    {
      "title": "CMS provider guidance on coordination of benefits",
      "url": "https://www.cms.gov/medicare/coordination-benefits-recovery/provider-services",
      "scope": "The provider services page distinguishes the Benefits Coordination & Recovery Center’s work from Medicare claims processing. A questionnaire receipt alone cannot confirm an individual claim’s status."
    }
  ]
},
 {
  "slug": "choose-a-correction-or-review",
  "title": "Corrected claim or appeal? How to decide",
  "summary": "Compare the submitted claim with the payer’s record. Find out when to check correction instructions and when to look for a review process.",
  "firstCheck": "Put the submitted claim, the response and the documented service side by side. Write down the exact value or decision you dispute. Also establish whether the receiver returned the claim, is still processing it, or issued a decision.",
  "updatedOn": "31 October 2026",
  "sourcesCheckedOn": "31 October 2026",
  "scopeNote": "These are investigation recommendations, with Medicare FFS rules labeled separately. Do not change accurate data to seek payment. Confirm the applicable deadline promptly: a Medicare reopening request does not pause the appeal clock (see the Medicare section below). This guide does not determine appeal eligibility or patient liability.",
  "branches": [
    {
      "finding": "The claim was returned or rejected before a decision on the disputed service.",
      "evidence": {"stage": "front"},
      "action": "Read the actual error and compare the submitted value with the source record. If an error is confirmed, follow the receiver’s return/correction instructions. Ask whether the original claim remains in its system and which submission method applies. If the data is accurate or the stage is unclear, request clarification before treating the message as an appealable denial.",
      "keep": "The original submission, full response, confirmed error or open question, receiver instructions and any new receipt record."
    },
    {
      "finding": "The claim contains a documented reporting error.",
      "evidence": {"finding": "discrepancy"},
      "action": "Have the responsible billing or coding staff validate the correct value against the service record. Then establish the payer’s correction route for this claim’s current status. Confirm how to identify the original claim and what information to include. Do not guess a replacement indicator or change an unrelated field.",
      "keep": "The original and corrected values, evidence supporting the change, applicable payer instructions and the submitted version."
    },
    {
      "finding": "The submitted data is accurate, but there is evidence of a processing discrepancy.",
      "evidence": {"finding": "accurate"},
      "action": "Show the payer the specific difference between the submitted record and its processing or received record. Ask for the appropriate processing inquiry or correction. Confirm whether a separate formal review must be filed to protect an available right; do not assume a service ticket substitutes for it.",
      "keep": "Matched claim references, comparison records, the disputed processing detail, ticket number and any separate review requirements."
    },
    {
      "finding": "The data is accurate and you dispute a coverage, policy or payment decision.",
      "evidence": {"stage": "adjudicated", "finding": "accurate"},
      "action": "Obtain the stated rationale and the rule that applies to this product, service and date. Identify the review route available to the requester, its submission channel, deadline trigger and required evidence. Address why the rule or its application is disputed. Repeating an unchanged claim does not explain that dispute.",
      "keep": "Decision notice, applicable policy or contract passage, evidence supporting and weakening the argument, and any required representative authorization."
    },
    {
      "finding": "You cannot establish the error, claim status or available route.",
      "action": "Make a short list of the missing facts and ask the receiver to resolve them. Assign a follow-up owner. Escalate promptly if a deadline may be approaching or instructions conflict. Do not fill the gap with an invented correction, assumed appeal right or estimated filing period.",
      "keep": "Unanswered questions, notices and event dates, conflicting instructions and contact attempts."
    }
  ],
  "sections": [
    {
      "title": "1. Name the problem before choosing a form",
      "paragraphs": [
        "Use a specific statement: “The submitted service date differs from the signed record,” “The payer received a different value,” or “The cited policy appears to address a different setting.” Treat each as a hypothesis until the records support it. A balance on the account is not enough to choose a remedy.",
        "A correction changes supported claim information. A processing inquiry asks what happened to the information received. A formal review challenges a decision through an established process. Payers may use labels such as replacement, reconsideration or appeal differently; confirm the procedure behind the label. These descriptions organize your investigation, not prescribe a transaction."
      ]
    },
    {
      "title": "2. If Medicare returned the claim as unprocessable",
      "paragraphs": [
        "For incomplete or invalid information handled under Medicare Claims Processing Manual Chapter 1, sections 80.3.1–80.3.2, an unprocessable return is not a denial carrying appeal rights. The supported correction channel depends on how it was returned. Confirm that classification; some edits have different instructions. Do not classify every remittance message as an appealable decision."
      ],
      "sourceUrls": [
        "https://www.cms.gov/regulations-and-guidance/guidance/manuals/downloads/clm104c01.pdf"
      ]
    },
    {
      "title": "3. If a Medicare claim needs a clerical correction",
      "paragraphs": [
        "CMS separates minor-error corrections from appeals. Chapter 34 describes reopenings and also permits eligible Part A providers to continue using adjusted claims. Ask the MAC which route fits the error and claim type; not every correction requires the same method.",
        "A Medicare reopening request does not pause the time to request an appeal. Confirm any separate action promptly. Do not assume a reopening will be granted or use it as a substitute for an unavailable appeal."
      ],
      "sourceUrls": [
        "https://www.cms.gov/Regulations-and-Guidance/Guidance/Manuals/downloads/clm104c34.pdf"
      ]
    },
    {
      "title": "4. If you are considering a Medicare redetermination",
      "paragraphs": [
        "CMS describes redetermination as review of an initial claim determination by MAC staff who did not make that determination. First establish an appealable determination and that the requester is a proper party or representative. Use the applicable MAC instructions and supporting evidence; a telephone inquiry alone is not the written redetermination request described by CMS.",
        "These Medicare FFS distinctions do not establish the process for Medicare Advantage, Medicaid, a commercial plan, or a contracted provider dispute. For those cases, obtain the instructions for the actual product and requesting party. A member appeal page is not enough to establish a provider’s contractual dispute process."
      ],
      "sourceUrls": [
        "https://www.cms.gov/medicare/appeals-grievances/fee-for-service/first-level-appeal-redetermination-medicare-contractor"
      ]
    },
    {
      "title": "5. Confirm the route, timing and evidence before sending",
      "paragraphs": [
        "Ask: Which process applies to this claim and issue? Who can submit it? What identifies the original claim? Which channel and attachments are required? What event starts the deadline, how is it counted, and where is that requirement written? Keep the answer with its source. If a phone answer conflicts with written instructions, preserve both and escalate the conflict.",
        "Keep sending evidence separate from receipt evidence. Do not assume an inquiry, correction or informal review extends another deadline. Use your organization’s approved system for case details; do not put patient information into this website’s search or contact messages."
      ]
    },
    {
      "title": "6. Verify the result and reduce repeat work",
      "paragraphs": [
        "Check whether the response addresses the intended claim, field or policy dispute. A received submission is not a promise of payment. If the next response raises a new issue, record it separately instead of repeatedly sending the same request.",
        "For recurring problems, identify who owns the cause: source documentation, billing entry, transmission mapping or payer processing. Use confirmed cases to improve that part of the process. Preserve both versions and the reason for any change rather than erasing the original record."
      ]
    }
  ],
  "examples": [
    {
      "title": "Fictional example: a documented date-entry error",
      "facts": "The saved submitted claim has a service date that differs from the signed service record. The response identifies that date as a problem.",
      "reasoning": "The comparison supports a reporting error, but does not establish whether to send a new claim, a replacement or another correction request. The claim’s processing status still matters.",
      "action": "Validate the date with the responsible staff, confirm status and the receiver’s correction instructions, and keep the original and corrected versions. If the records conflict, resolve that conflict first. A corrected date does not establish coverage or guarantee payment."
    },
    {
      "title": "Fictional example: accurate data, disputed policy scope",
      "facts": "A claim and service record agree. The decision cites a policy, but the available version appears to describe a different setting.",
      "reasoning": "This supports investigating the policy’s applicability; it does not prove the payer is wrong or justify changing accurate data.",
      "action": "Retrieve the policy version effective for the service and the decision rationale. If the mismatch is confirmed, establish the requester’s available review process and timing, then submit the relevant argument and evidence. If the policy does apply, reassess the case rather than repeating the same unsupported dispute."
    }
  ],
  "sourceLinks": [
    {
      "title": "CMS: Incomplete or invalid claims — Chapter 1 (PDF)",
      "url": "https://www.cms.gov/regulations-and-guidance/guidance/manuals/downloads/clm104c01.pdf",
      "scope": "Medicare FFS; sections 80.3.1–80.3.2, PDF pages 217–219. Section revisions 1588 and 4388; chapter cover revision 13725 (10 April 2026). Checked 31 October 2026. Supports the unprocessable-return distinction; specific edit exceptions and submission instructions still matter."
    },
    {
      "title": "CMS: Reopenings — Chapter 34 (PDF)",
      "url": "https://www.cms.gov/Regulations-and-Guidance/Guidance/Manuals/downloads/clm104c34.pdf",
      "scope": "Medicare FFS; sections 10, 10.4 and 10.4.1, PDF pages 3 and 5–6. Cover revision 4219 (25 January 2019). Checked 31 October 2026. Supports the correction/appeal distinction and clock warning; not a guarantee of reopening."
    },
    {
      "title": "CMS: First-level appeal — redetermination",
      "url": "https://www.cms.gov/medicare/appeals-grievances/fee-for-service/first-level-appeal-redetermination-medicare-contractor",
      "scope": "Original Medicare FFS; opening paragraph, Requesting a Redetermination, and Dismissal of a Redetermination Request. Page modified 10 March 2026; checked 31 October 2026. Supports requester and process distinctions; this guide does not calculate a case-specific deadline."
    }
  ]
},
 {
  "slug": "build-a-deadline-evidence-record",
  "title": "Proof of timely filing and appeal deadlines",
  "summary": "Check a filing deadline against the payer’s instructions. Compare clearinghouse records, payer receipts and the date of the decision.",
  "firstCheck": "Name the action that is due: initial claim filing, correction, a particular review or appeal, or a response to an information request. Identify who is acting and the payer/product. Then find the written requirement for that exact process.",
  "updatedOn": "31 October 2026",
  "sourcesCheckedOn": "31 October 2026",
  "scopeNote": "This is an investigation checklist, not a deadline calculator. It supplies no default filing period or extension. If time may be short, escalate promptly rather than waiting to finish the checklist. Medicare examples below do not set deadlines for other payers or establish that an appeal is available.",
  "branches": [
    {
      "finding": "The action, applicable rule and starting event are confirmed.",
      "evidence": {"scope": "known"},
      "action": "Record the time unit and counting instructions, calculate the date and have a second person check it against the source. Confirm the correct recipient, submission channel and what counts as timely filing. Preserve receipt evidence after sending.",
      "keep": "Exact rule and effective period, trigger evidence, calculation, reviewer and submission/receipt records."
    },
    {
      "finding": "You have the rule but cannot establish the starting event.",
      "action": "Find the notice, delivery or portal record relevant to that event. Check whether the rule uses actual receipt, a receipt presumption, service, discharge or another event. Keep competing dates visible and request clarification; do not choose whichever gives more time.",
      "keep": "Notice date, available delivery or receipt evidence, source of each date and any unresolved discrepancy."
    },
    {
      "finding": "Two instructions give different deadlines or counting methods.",
      "action": "Compare their payer/product, requester, action, claim setting and effective period. If both appear applicable, ask the payer or appropriate specialist to resolve the conflict in writing. Escalate potential time pressure immediately; a pending question is not an assumed extension.",
      "keep": "Both passages, scope comparison, contact record and the unresolved timing risk."
    },
    {
      "finding": "The deadline appears to have passed.",
      "action": "Recheck the rule, event and calculation promptly. Then determine whether that exact process permits an exception, a late-filing request or another review route for this requester. Preserve evidence explaining the delay and follow the applicable instructions if a route exists. Do not promise an extension, assume an appeal, or change a date to make the case appear timely.",
      "keep": "Original timeline, evidence supporting or weakening the exception, controlling instructions and the resulting decision."
    },
    {
      "finding": "You are switching from an inquiry or correction to another process.",
      "action": "Create a separate deadline record for the new action. Confirm its own trigger and any effect of the earlier request under the actual rule. Do not treat a phone call, service ticket or corrected claim as automatically pausing or restarting another clock.",
      "keep": "Each process and source separately, all notices, earlier requests and evidence of receipt."
    }
  ],
  "recordFields": [
    {
      "field": "Action and requester",
      "check": "Identify the precise filing or review step and who can take it. A member appeal and a provider dispute may be different processes."
    },
    {
      "field": "Applicable coverage",
      "check": "Record payer, product, program, relevant jurisdiction and claim setting. Confirm the instruction covers this case."
    },
    {
      "field": "Controlling source",
      "check": "Keep its title, URL or document, exact section and effective period. A search snippet or remembered deadline is not the rule."
    },
    {
      "field": "Starting event",
      "check": "Name the trigger and evidence for it. Record service, notice, sending and receipt dates separately; identify any applicable receipt presumption."
    },
    {
      "field": "Counting method",
      "check": "Record the stated unit, start/end treatment, calendar or business days, and any supported weekend/holiday rule. Check months and years as written rather than substituting a fixed day count."
    },
    {
      "field": "Submission requirements",
      "check": "Confirm recipient, channel, required contents and whether sending or receipt governs. Keep evidence linking the submission to this action."
    },
    {
      "field": "Exceptions and uncertainty",
      "check": "Record the actual exception criteria and supporting facts, or mark them unresolved. An exception request is not an approval."
    },
    {
      "field": "Calculation and follow-up",
      "check": "Keep the arithmetic, checked date, reviewer and follow-up owner. Set an internal target separately from the governing deadline."
    }
  ],
  "sections": [
    {
      "title": "1. Keep the filing and review records separate",
      "paragraphs": [
        "A claim can be involved in more than one process. Create a separate entry for each action rather than attaching one “deadline” to the entire account. If you do not yet know whether the response is a return, a processing status or a decision, establish that before selecting a review period.",
        "Use the checklist below in your approved work system. These are recommended investigation fields, not a universal list of documents a payer requires. Do not enter patient details in this website’s search or contact messages."
      ]
    },
    {
      "title": "2. Check what the receipt evidence actually proves",
      "paragraphs": [
        "For Medicare FFS initial filing, Chapter 1 ties the receipt date to the appropriate claims-processing contractor and the submission requirements. A biller should therefore check the receiver and claim reference, rather than assuming an internal “sent” timestamp establishes timely filing. Initial-filing exceptions are addressed separately in section 70.7.",
        "As an investigation step, compare the saved submission, acknowledgment, payer record and any delivery information. Note missing links. A record may establish only one event; do not treat it as proof of every later stage."
      ],
      "sourceUrls": [
        "https://www.cms.gov/regulations-and-guidance/guidance/manuals/downloads/clm104c01.pdf"
      ]
    },
    {
      "title": "3. Check the counting rule for this review",
      "paragraphs": [
        "For Medicare FFS redeterminations, Chapter 29 addresses notice receipt, delivery allowances and weekend or nonwork-day treatment. Those instructions belong to that review process. Do not apply them automatically to initial claim filing or another payer’s dispute.",
        "When calculating any deadline, show the rule used beside the arithmetic. If the source says months or calendar years, do not replace it with a remembered number of days. If the counting convention is missing, flag the date as unconfirmed and seek clarification."
      ],
      "sourceUrls": [
        "https://www.cms.gov/regulations-and-guidance/guidance/manuals/downloads/clm104c29.pdf"
      ]
    },
    {
      "title": "4. Investigate an exception without assuming it applies",
      "paragraphs": [
        "CMS distinguishes beneficiary and provider/supplier good-cause considerations for late Medicare redeterminations. Provider extensions are not routinely granted. An exception needs the applicable criteria and case evidence; a general statement that “Medicare allows late appeals” is not enough.",
        "For an initial-filing problem, return to the initial-filing authority instead of borrowing an appeal exception. If official guidance, a notice and a phone answer conflict, preserve the conflict for the responsible reviewer. Do not present a favorable interpretation as an approved extension."
      ],
      "sourceUrls": [
        "https://www.cms.gov/regulations-and-guidance/guidance/manuals/downloads/clm104c29.pdf"
      ]
    },
    {
      "title": "5. Do not assume another request stops the clock",
      "paragraphs": [
        "CMS Chapter 34 states that requesting a Medicare reopening does not pause the appeal filing period. Keep any available appeal deadline separate while investigating a reopening. This warning does not mean every claim decision is appealable.",
        "For other processes, identify the actual authority for any pause, restart or extension. After taking action, match the receipt record to the submitted request and track the next response. Review unresolved timing questions at handoff so they do not disappear when a different biller takes over."
      ],
      "sourceUrls": [
        "https://www.cms.gov/Regulations-and-Guidance/Guidance/Manuals/downloads/clm104c34.pdf"
      ]
    }
  ],
  "examples": [
    {
      "title": "Fictional example: the notice and office log show different dates",
      "facts": "A notice is dated Monday; the office log records delivery on Thursday. Staff have not yet identified the rule governing the requested review.",
      "reasoning": "The dates describe different events. Neither can be chosen merely because it produces a later deadline. A receipt presumption or evidence rule may also matter.",
      "action": "Identify the process and rule, retain the notice and delivery record, and establish the required trigger before calculating. If time may be short, escalate now. The example sets no filing period and does not establish eligibility for review."
    },
    {
      "title": "Fictional example: a processing ticket is still open",
      "facts": "The office opened a payer service ticket after a decision and has now found a possible formal review route. No written instruction says the ticket pauses that review period.",
      "reasoning": "A ticket and a formal review are separate actions. The office has not established an extension or even confirmed who may request the review.",
      "action": "Confirm eligibility, trigger, recipient and deadline promptly, and determine the required action under that rule. Keep the ticket history separately. If the period appears expired, investigate the applicable late-filing route without assuming one exists."
    }
  ],
  "sourceLinks": [
    {
      "title": "CMS: Initial claim filing — Chapter 1 (PDF)",
      "url": "https://www.cms.gov/regulations-and-guidance/guidance/manuals/downloads/clm104c01.pdf",
      "scope": "Medicare FFS; sections 70.2–70.3 and 70.7, PDF pages 184–188 and 190–191. Cover revision 13725, issued 10 April 2026. Checked 31 October 2026. Receipt/submission and initial-filing exceptions; not a universal appeal rule."
    },
    {
      "title": "CMS: Appeal timing — Chapter 29 (PDF)",
      "url": "https://www.cms.gov/regulations-and-guidance/guidance/manuals/downloads/clm104c29.pdf",
      "scope": "Medicare FFS; sections 240–240.3, PDF pages 15–18. Cover revision 12423, issued 20 December 2023; relevant section revision 4278. Checked 31 October 2026. Redetermination counting and good-cause distinctions; other processes require their own authority."
    },
    {
      "title": "CMS: Reopening and appeal clocks — Chapter 34 (PDF)",
      "url": "https://www.cms.gov/Regulations-and-Guidance/Guidance/Manuals/downloads/clm104c34.pdf",
      "scope": "Medicare FFS; section 10, PDF page 3. Cover revision 4219, 25 January 2019; section revision 3568. Checked 31 October 2026. Supports the reopening clock warning, not appeal eligibility or an extension."
    }
  ]
},
{
  "slug": "workers-comp-medical-claim",
  "title": "Workers’ comp or health insurance for an injury?",
  "summary": "Check whether the workers’ compensation carrier reviewed the specific service in question and what evidence to request from each payer.",
  "firstCheck": "Put the health plan’s notice next to the billed line. Which visit, treatment and date does it question? Now look for a carrier decision about that same service. An employer name, accident date or case number gives you a lead; none tells you what the carrier decided about this bill.",
  "updatedOn": "19 November 2026",
  "sourcesCheckedOn": "19 November 2026",
  "scopeNote": "These are billing investigation steps. The Medicare example below has a narrower scope. Confirm the applicable state program, payer instructions and filing or review period. Do not transfer a balance to the patient on the strength of this message.",
  "branches": [
    {
      "finding": "The carrier confirms in writing that it accepts this service for the injury.",
      "action": "Match the service date, provider and treatment to the acceptance. Ask the carrier where and how to send the bill, what reference to include and what timing rule applies. Check for an earlier submission before sending it. Follow up on its receipt and decision.",
      "keep": "Acceptance, affected lines, carrier billing instructions, submission and receipt."
    },
    {
      "finding": "There is a case number, but the case is pending or the accepted treatment is unclear.",
      "action": "Ask the adjuster: “Does the decision include this treatment on this date? If not, is that because it was excluded, denied or not yet reviewed?” Ask both payers about any deadline while this is resolved. Assign an owner and a follow-up date.",
      "keep": "Carrier response, unanswered question, contact reference, applicable notice and deadline source."
    },
    {
      "finding": "The health plan linked the visit to an injury, but your records point to a different service.",
      "action": "Compare the saved outbound claim with the encounter record. If an injury indicator was entered in error, confirm the payer’s correction instructions. If the submitted information was accurate, ask what record triggered the linkage and how to request review. Never change an accurate diagnosis to move the claim.",
      "keep": "Original claim, documentation supporting the distinction and the payer’s correction or review instructions."
    },
    {
      "finding": "The carrier denied part of the bill, or both payers say the other is responsible.",
      "action": "Separate the disputed lines from the accepted ones. Obtain each written decision and its reason. Ask the plan’s coordination-of-benefits team to reconcile the two decisions and identify the available review route. Escalate a conflict or approaching deadline rather than sending the same bill back and forth.",
      "keep": "Line-level decisions, payer correspondence, deadline triggers and the assigned follow-up owner."
    }
  ],
  "sections": [
    {
      "title": "Ask about the service, not just the accident",
      "paragraphs": [
        "In your approved billing system, keep the injury date, date of treatment and date of the decision separate. Ask which employer and carrier handled the injury at the time, what body part or condition the decision covers, and whether it addresses this service. A note that an accident happened at work cannot answer all three questions.",
        "If the office has only a phone reference, record exactly what was confirmed. Request the written decision or the next step for obtaining one. A status inquiry is not a substitute for filing a required response."
      ]
    },
    {
      "title": "When the patient also has Medicare",
      "paragraphs": [
        "CMS explains that workers’ compensation pays first for services related to a covered occupational injury or illness. If the carrier denies all or part because workers’ compensation does not cover it, CMS says a claim may be filed with Medicare. A pending file is different from that coverage decision; neither situation guarantees Medicare payment.",
        "For an actual Medicare case, check the denial reason, affected lines and applicable Medicare billing instructions. Do not use this Medicare example as the rule for a commercial health plan or as authority to bill a patient."
      ],
      "sourceUrls": [
        "https://www.cms.gov/medicare/coordination-benefits-recovery/overview/secondary-payer"
      ]
    },
    {
      "title": "Close the loop on the affected line",
      "paragraphs": [
        "After a correction or review, match the new response to the original line. Did the payer accept the submission, request information or make a payment decision? Record which occurred. If the same dispute returns, send the competing decisions to the person responsible for coordination rather than repeating the last submission."
      ]
    }
  ],
  "examples": [
    {
      "title": "Fictional example: one accepted visit, later therapy still in question",
      "facts": "An adjuster confirms a shoulder evaluation. The bill under review is for therapy three weeks later.",
      "reasoning": "The letter identifies the evaluation only. It does not settle responsibility for the therapy.",
      "action": "Ask for the service-specific determination and preserve both dates. Follow the confirmed billing route if the therapy is included; otherwise obtain the reason and review options."
    },
    {
      "title": "Fictional example: an old wrist injury and a new hearing test",
      "facts": "A plan flags a hearing test; the only work-injury case the office can find concerns a wrist. The saved claim shows no reported link.",
      "reasoning": "The two records may have been linked incorrectly. The office does not yet know what the payer used.",
      "action": "Ask which record connects this encounter to the injury. If the claim was accurate, seek review with the encounter documentation and the payer’s reference. Do not send the bill to the wrist carrier merely because its file exists."
    }
  ],
  "sourceLinks": [
    {
      "title": "CMS: Medicare Secondary Payer",
      "url": "https://www.cms.gov/medicare/coordination-benefits-recovery/overview/secondary-payer",
      "scope": "Common situations, item 7, Workers’ Compensation Insurance. Supports the Medicare payment-order and noncoverage distinction above; it does not decide an individual claim or supply a commercial or state deadline."
    }
  ]
},
 {
  "slug": "check-coverage-on-the-service-date",
  "title": "Coverage ended? Verify the date of service",
  "summary": "Compare the last day of employer coverage with the visit date. Check enrollment changes and confirm which policy the payer reviewed.",
  "firstCheck": "Open the payer’s response beside the claim you sent. Pick one disputed service line. Read its date of service and the plan and member details you used. Ask which coverage period the plan used for that person. Get the first covered day and, if coverage ended, the last covered day. If it gives a “termination date,” ask whether that was the last covered day or the first day without coverage.",
  "updatedOn": "24 November 2026",
  "sourcesCheckedOn": "24 November 2026",
  "scopeNote": "Use this for a professional claim to a U.S. private employer health plan. The COBRA checks below apply only when federal continuation coverage is relevant. Medicare, Medicaid, Marketplace plans and state continuation programs have their own rules.",
  "branches": [
    {
      "finding": "The saved claim has the wrong service date, plan or member details.",
      "evidence": {"finding": "discrepancy"},
      "action": "Compare the disputed field with the encounter record or dated enrollment confirmation. If the visit date was entered incorrectly, keep the clinical record supporting the correct date. Ask which correction process applies. If the wrong plan received the claim, verify the intended plan covered this person on the visit date and check its filing instructions.",
      "keep": "The original submission, the record supporting the change, the receiving plan’s instructions and its acknowledgment."
    },
    {
      "finding": "The plan confirms that coverage included the visit. The original claim details match.",
      "evidence": {"finding": "accurate"},
      "action": "Ask which enrollment dates the claims team used when it processed the line. Give the reference for the confirmed dates. Ask whether the plan can reprocess the existing claim or requires a provider review request. Track the original claim through the next decision.",
      "keep": "The dated coverage confirmation, original claim reference, payer instructions and follow-up date."
    },
    {
      "finding": "A COBRA election, premium or reinstatement is still pending.",
      "action": "Ask the plan administrator what is pending for this person and which dates could change. Ask the claims team how to protect any filing or review deadline while enrollment is being resolved. Set a follow-up and recheck the service date when the plan updates its record.",
      "keep": "The status and date of each answer, the unresolved condition, who will confirm it and the applicable claim deadline."
    },
    {
      "finding": "The plan confirms the visit falls outside the final coverage dates.",
      "action": "Check whether another plan is documented for that visit. Verify its dates and filing route before sending a claim. If no other coverage is documented, send the evidence to the person responsible for financial review before anyone assigns a patient balance.",
      "keep": "The confirmed last covered day, service date, any other coverage checked and the person taking the next step."
    },
    {
      "finding": "The only result is today’s status, or the administrator and the claims team give different dates.",
      "action": "Request a dated eligibility response for this member and service date. Give each team the two dates and ask which record it used and who can reconcile them. Keep the case open with an owner. Escalate an approaching deadline using the applicable plan instructions.",
      "keep": "Both responses, the date each was obtained, the exact disagreement and the outstanding question."
    }
  ],
  "sections": [
    {
      "title": "What to ask when COBRA is mentioned",
      "paragraphs": [
        "COBRA can let a qualifying person temporarily continue job-based coverage. First confirm that the plan, the event and this person qualify. A former employee and a dependent can make separate elections. Ask whose enrollment the answer describes."
      ],
      "sourceUrls": [
        "https://www.ecfr.gov/current/title-26/chapter-I/subchapter-D/part-54/section-54.4980B-1#p-54.4980B-1(A-1:)(a)",
        "https://www.ecfr.gov/current/title-26/chapter-I/subchapter-D/part-54/section-54.4980B-6#p-54.4980B-6(A-3:)(b)"
      ]
    },
    {
      "title": "When an inactive result can change",
      "paragraphs": [
        "For a federal COBRA plan that reimburses care, an enrollment record can show a gap while an election is open. Ask whether the plan could restore coverage for this visit after a timely election and any required payment. If the person previously waived COBRA and then revoked the waiver, ask for the actual start date. The plan can start coverage at revocation.",
        "If the person already elected and the plan is awaiting payment for the period, ask what it will report for this visit if payment is timely. Federal rules require the plan to explain the applicable conditional status when the provider inquires. Record its answer before asking the claims team to act."
      ],
      "sourceUrls": [
        "https://www.ecfr.gov/current/title-26/chapter-I/subchapter-D/part-54/section-54.4980B-6#p-54.4980B-6(A-3:)(b)",
        "https://www.ecfr.gov/current/title-26/chapter-I/subchapter-D/part-54/section-54.4980B-8#p-54.4980B-8(A-5:)(c)"
      ]
    },
    {
      "title": "Keep the coverage decision and claim decision together",
      "paragraphs": [
        "For future checks, save the date you asked about and the date you received the answer as separate fields in your approved billing system. If eligibility changes later, keep both versions. Ask the claims team to identify the decision on the original line. Coverage for the date resolves only the enrollment question."
      ]
    }
  ],
  "examples": [
    {
      "title": "Fictional example — “Active today” after a plan change",
      "facts": "A clinic billed a 12 March office visit. Its April eligibility check shows active coverage. The claims team says this member’s coverage under that plan began on 1 April.",
      "reasoning": "The April check answers a different question from the March claim.",
      "action": "Ask for the member’s March enrollment history. If another plan confirms it covered 12 March, follow that plan’s instructions. If the original plan later confirms it also covered 12 March, clarify the plans’ payment order before submitting."
    },
    {
      "title": "Fictional example — A later update includes the earlier visit",
      "facts": "A claim for a 7 June visit was denied. On 18 June, the administrator says the person elected COBRA and the required payment is still pending. On 26 June, the plan confirms in writing that coverage was restored effective 1 June.",
      "reasoning": "The 18 June answer leaves the visit unresolved. The 26 June confirmation includes the visit.",
      "action": "While payment is pending, verify the claim review deadline. After the written update, give the claims team the original claim reference and ask how it will review the 7 June line. Keep its new decision."
    }
  ],
  "sourceLinks": [
    {
      "title": "26 CFR § 54.4980B-1 — Who can elect continuation coverage?",
      "url": "https://www.ecfr.gov/current/title-26/chapter-I/subchapter-D/part-54/section-54.4980B-1#p-54.4980B-1(A-1:)(a)",
      "scope": "Q&A-1(a). Introduces the opportunity to elect continuation when a qualifying event would cause a qualified beneficiary to lose coverage. Confirm eligibility with the plan administrator."
    },
    {
      "title": "26 CFR § 54.4980B-6 — Election, effective dates and individual elections",
      "url": "https://www.ecfr.gov/current/title-26/chapter-I/subchapter-D/part-54/section-54.4980B-6#p-54.4980B-6(A-3:)(b)",
      "scope": "Q&A-3(a)–(b), Q&A-4 and Q&A-6. The provider inquiry example in Q&A-3(b) concerns indemnity or reimbursement arrangements."
    },
    {
      "title": "26 CFR § 54.4980B-8 — Confirming coverage while payment is pending",
      "url": "https://www.ecfr.gov/current/title-26/chapter-I/subchapter-D/part-54/section-54.4980B-8#p-54.4980B-8(A-5:)(c)",
      "scope": "Q&A-5(c). Describes what the plan must explain to a provider after election when payment for the period has yet to arrive."
    }
  ]
},
{
  "slug": "trace-a-duplicate-claim",
  "title": "Duplicate claim denial? Trace the original",
  "summary": "Find the original claim and its payment decision, even when the payment was zero. Work through a CGS Medicare Part B example.",
  "firstCheck": "Open the duplicate notice alongside the payer’s claim history for the date of service. Find the earlier payer claim number and its decision on the affected line. A clearinghouse receipt or a zero balance in your posting system cannot tell you which claim the payer matched.",
  "updatedOn": "27 November 2026",
  "sourcesCheckedOn": "27 November 2026",
  "scopeNote": "The myCGS instructions apply to Original Medicare claims handled by CGS Jurisdiction 15 Part B. For another payer, use its own claim-status and review instructions. A duplicate notice alone does not establish who owes the balance.",
  "branches": [
    {
      "finding": "I found the earlier decision, but our office received no payment.",
      "evidence": {"stage": "adjudicated"},
      "action": "Read the amounts on the earlier remittance for the specific service. A deductible can explain a processed line with no Medicare payment. Reconcile that decision with your posting record and look at any other adjustments before deciding whether there is an unresolved issue.",
      "keep": "The earlier payer claim number, remittance date, line amounts and the second claim reference."
    },
    {
      "finding": "The same service appears in two transmissions.",
      "action": "Match the saved outbound versions to the dates and references the clearinghouse actually transmitted. If the earlier line reached a decision, investigate that decision for any remaining issue. Ask the vendor why a second transmission occurred before releasing another copy.",
      "keep": "Both transmission references, their acknowledgment records and the original decision."
    },
    {
      "finding": "Our records show two separate services on the same day.",
      "action": "Identify what distinguishes the encounters in the existing documentation and compare both billed lines. Ask the payer which line it matched and for the instructions that govern that particular repeated service. Change a submitted detail only when the record supports the change.",
      "keep": "The two encounter records, line details, payer reference and instructions for this service."
    },
    {
      "finding": "I cannot locate the original claim or the payer says it is pending.",
      "action": "Ask for the reference and service line used for the match. If the original is pending, ask whether anything is outstanding. If it cannot be found, check routing and transmission history with the submitter. Record the unresolved question and check any deadline on the notice.",
      "keep": "The status response, search date, transmission references and who will trace the match."
    }
  ],
  "sections": [
    {
      "title": "Find the decision even when there was no deposit",
      "paragraphs": [
        "CGS directs J15 Part B offices to check claim history, including through myCGS. Bring up the date of service and open the earlier decision. Then compare its service line with the line on the duplicate notice. Medicare remittances itemize claim or line decisions, which is why a bank deposit alone cannot settle the question."
      ],
      "sourceUrls": [
        "https://www.cgsmedicare.com/partb/cs/howdoi/claims_004.html",
        "https://www.cms.gov/medicare/coding-billing/electronic-billing/health-care-payment-remittance-advice"
      ]
    },
    {
      "title": "Give the claim-status team a question they can answer",
      "paragraphs": [
        "Try asking, “Which earlier claim and service line did you use for this match, and what is its current status?” If the payer identifies an earlier claim, read its decision before choosing your next action. If you and the payer identify different lines, retain both references so the difference can be traced."
      ],
      "sourceUrls": [
        "https://www.cgsmedicare.com/partb/cs/howdoi/claims_004.html"
      ]
    }
  ],
  "examples": [
    {
      "title": "One visit, two sends, no deposit",
      "facts": "A fictional office transmitted the same visit twice. The second claim received a duplicate notice. The first had no payment posted.",
      "reasoning": "The original remittance assigns the allowed amount on that line to the deductible. The absence of a deposit had made the original look unprocessed.",
      "action": "Reconcile the first decision and ask the clearinghouse to trace the resend. Investigate any remaining discrepancy on the original."
    },
    {
      "title": "Two visits, one unexplained match",
      "facts": "A fictional office has a morning encounter and a separately documented evening encounter. The response for the second references a duplicate.",
      "reasoning": "The same date is insufficient to establish whether the payer compared the correct services. The earlier line reference is missing.",
      "action": "Ask for the matched line, compare it with both records, and obtain the payer’s instructions for the documented situation."
    }
  ],
  "sourceLinks": [
    {
      "title": "CGS Medicare J15 Part B • Investigating a duplicate claim",
      "url": "https://www.cgsmedicare.com/partb/cs/howdoi/claims_004.html",
      "scope": "Claim history, deductible and clearinghouse transmission checks. See the opening paragraph and the myCGS option."
    },
    {
      "title": "CMS • Medicare payment and remittance advice",
      "url": "https://www.cms.gov/medicare/coding-billing/electronic-billing/health-care-payment-remittance-advice",
      "scope": "Original Medicare. See the electronic and paper remittance section for claim and line decisions and adjustments."
    }
  ]
},
{
  "slug": "compare-a-prior-authorization-with-the-claim",
  "title": "Prior authorization approved but claim denied?",
  "summary": "Match a Medicare hospital outpatient authorization to the billed service, date and tracking number. Check which part of the denial remains open.",
  "firstCheck": "Place the authorization decision letter, the hospital’s saved outbound claim and the denied line together. Which service did Medicare affirm, when was it performed, and which tracking number did the contractor receive? A scheduling note marked “approved” cannot answer all three questions.",
  "updatedOn": "27 November 2026",
  "sourcesCheckedOn": "27 November 2026",
  "scopeNote": "This worked example covers Original Medicare’s prior authorization program for certain hospital outpatient department services. Check the facility’s exemption status and the program in effect on the date of service. Medicare Advantage and commercial plans have their own requirements.",
  "branches": [
    {
      "finding": "The approved service and date match, but the tracking number is missing or different.",
      "action": "Compare the unique tracking number (UTN) on the affirmative letter, the outbound hospital claim and the contractor’s received record. Find where the values first differ. Ask the contractor which correction or review process applies at this claim’s current stage.",
      "keep": "Letter, outbound version, received value, denial reason and contractor reference."
    },
    {
      "finding": "The service changed, or the letter approved only part of the request.",
      "action": "Find the specific service in the written decision and compare it with the service documented and billed. If the denied line is different, ask the contractor how the existing claim can be reviewed in that situation. Preserve the actual procedure and service date in your records.",
      "keep": "Line-by-line decision, record of the service performed, claim decision and applicable notice instructions."
    },
    {
      "finding": "The service took place outside the apparent authorization period.",
      "action": "Check the letter’s decision date and the actual service date. Confirm the applicable validity period for this program with the contractor. If the service already occurred, ask what route remains available for that claim before initiating any new request.",
      "keep": "Decision date, service date, precise program guidance and the contractor’s answer."
    },
    {
      "finding": "The service, date and tracking number match, but the line still denied.",
      "evidence": {"stage": "adjudicated"},
      "action": "Read the full payment decision for a separate processing issue. CMS describes checks at the claim stage and information that can emerge after prior authorization. Ask which requirement led to this denial and what evidence addresses it. Check the decision’s review instructions and deadline.",
      "keep": "The matched records, exact claim-stage finding and notice showing how to seek review."
    },
    {
      "finding": "I have no letter or only a response to the authorization request.",
      "action": "Obtain the written decision from the hospital team that submitted the request. Confirm whether this facility and service required authorization at the time. Identify whether you have a request decision or a denied claim before selecting the process described in the CMS guide.",
      "keep": "Request record, facility status for the date, any claim decision and the party responsible for follow-up."
    }
  ],
  "sections": [
    {
      "title": "Establish which Medicare program and facility are involved",
      "paragraphs": [
        "Check the hospital outpatient setting, service category and date against the CMS program page. If the hospital reports an exemption, verify that it covered the period in question. For another payer, obtain its approval letter and policy for this service before applying any procedural instruction."
      ],
      "sourceUrls": [
        "https://www.cms.gov/data-research/monitoring-programs/medicare-fee-service-compliance-programs/prior-authorization-pre-claim-review-initiatives/prior-authorization-certain-hospital-outpatient-department-opd-services",
        "https://www.cms.gov/files/document/opd-operational-guide.pdf"
      ]
    },
    {
      "title": "Read the letter one service at a time",
      "paragraphs": [
        "Under this program a request can be partly affirmed. A tracking number identifies a request, so seeing that number alone does not establish that every service on it was affirmed. Read the determination for the billed line. Compare the hospital’s retained submission with the contractor’s received record when the number appears to be missing."
      ],
      "sourceUrls": [
        "https://www.cms.gov/files/document/opd-operational-guide.pdf"
      ]
    },
    {
      "title": "Check which decision you are responding to",
      "paragraphs": [
        "A request decision and a payment decision have different routes. The CMS operational guide describes request resubmission and, separately, claim appeals. If there is already a denial on the claim, start with that notice and its review instructions. When all authorization details match, identify the separate reason before asking for another authorization."
      ],
      "sourceUrls": [
        "https://www.cms.gov/files/document/opd-operational-guide.pdf"
      ]
    }
  ],
  "examples": [
    {
      "title": "The letter was present but its number was missing on the received claim",
      "facts": "A fictional outpatient department has an affirmative letter for the service and date. A billing-system note contains the number. The contractor reports no number on the claim.",
      "reasoning": "The note establishes what staff recorded locally. Only comparing the transmitted claim with the received record can locate the discrepancy.",
      "action": "Retrieve both versions, document where the value differs and ask the contractor which route applies to the denied claim."
    },
    {
      "title": "Two requested services received different decisions",
      "facts": "A fictional hospital’s letter affirms one service and leaves the second non-affirmed. The denial is for the second service.",
      "reasoning": "The scheduling screen summarizes the request as approved. The itemized letter explains why the two lines must be investigated separately.",
      "action": "Match the denied line with the second decision. Review the actual claim denial and the contractor’s instructions for that service."
    }
  ],
  "sourceLinks": [
    {
      "title": "CMS • Hospital outpatient prior authorization program",
      "url": "https://www.cms.gov/data-research/monitoring-programs/medicare-fee-service-compliance-programs/prior-authorization-pre-claim-review-initiatives/prior-authorization-certain-hospital-outpatient-department-opd-services",
      "scope": "Program scope, service categories and effective dates. Use the current service list for the specific item."
    },
    {
      "title": "CMS • Hospital outpatient operational guide (PDF)",
      "url": "https://www.cms.gov/files/document/opd-operational-guide.pdf",
      "scope": "2 March 2026 edition. See sections 4.1.1, 5, 7.1–7.3, 8.1 and 11 for validity, exemptions, individual service decisions, claims and appeals."
    }
  ]
},
{
  "slug": "medicare-other-insurance-primary",
  "title": "Medicare says another insurer pays first",
  "summary": "Check which coverage applied on the service date. Find out who can update a coordination of benefits record and who can review the claim.",
  "firstCheck": "Read the Medicare decision for the service date. Which other plan does Medicare show, and for what period? Compare that record with dated evidence from the other insurer. Ask whether the policy once covered this person, never belonged to them, or is still active.",
  "scopeNote": "This guide covers Original Medicare coordination of benefits for an apparent group health plan. Work injuries, liability coverage and Medicare Advantage have different considerations. Use your authorized billing system to handle individual records.",
  "branches": [
    {
      "finding": "The other policy was valid but ended before this visit.",
      "action": "Get written dates from the other plan. For a verified end to an existing Medicare Secondary Payer record, CMS directs the provider’s termination request to its Medicare claims payment office. Ask what evidence the office needs. Once the record reflects the dates, check the separate status of this specific claim.",
      "keep": "The other plan’s effective and termination dates, the affected service date, the Medicare record and the claims office reference."
    },
    {
      "finding": "The listed policy appears never to have covered this person.",
      "action": "Confirm the identity and plan in your authorized records. Report an apparently invalid record to the Benefits Coordination & Recovery Center (BCRC) for investigation. Ask the Medicare claims office separately about the affected line and the review deadline on the notice.",
      "keep": "Evidence identifying the mismatch, the BCRC investigation reference and the original Medicare payment decision."
    },
    {
      "finding": "Both policies were active for the service date.",
      "action": "Verify the reason Medicare expects the other plan to pay first. Establish the employment and coverage facts that apply to the visit. If the other plan already decided the line, compare that decision with the payer information your office transmitted. Refer the claim-specific question to the Medicare claims office.",
      "keep": "Dated coverage evidence, other plan’s line decision, outbound claim and Medicare response."
    },
    {
      "finding": "The coverage record was updated, but this claim still shows a denial.",
      "action": "Check the claim history for a later decision on the same line. If the original denial is still the most recent, ask the Medicare claims office whether it will reprocess the line or requires a provider request. Read the original notice for any time-sensitive action.",
      "keep": "Updated coverage record, original and latest claim references, written instructions and the applicable review date.",
      "evidence": {
        "stage": "adjudicated"
      }
    },
    {
      "finding": "The dates conflict or the other insurance is unidentified.",
      "action": "Ask which insurer and dates the Medicare record shows. Obtain dated confirmation from the other plan or benefits administrator. Identify which fact is still disputed before choosing a record correction or claim review.",
      "keep": "Both dated responses, the unresolved question and the next contact."
    }
  ],
  "sections": [
    {
      "title": "Was the record once correct, or was it invalid from the start?",
      "paragraphs": [
        "An old policy that genuinely ended and a policy incorrectly attributed to a person call for different requests. CMS directs termination requests to the Medicare claims payment office and reports of invalid records to the BCRC for investigation and deletion. Send the issue to the office that can act on that distinction."
      ],
      "sourceUrls": [
        "https://www.cms.gov/medicare/coordination-benefits-recovery/provider-services"
      ]
    },
    {
      "title": "Keep the coverage inquiry and the claim decision together",
      "paragraphs": [
        "The BCRC coordinates information about other coverage. The Medicare claims office handles the individual denial or adjustment. If the two inquiries proceed at the same time, keep a reference for each and confirm what will happen to the claim after the coverage investigation."
      ],
      "sourceUrls": [
        "https://www.cms.gov/medicare/coordination-benefits-recovery/provider-services",
        "https://www.cms.gov/medicare/coordination-benefits-recovery/beneficiary-services/reporting-other-health-insurance"
      ]
    }
  ],
  "examples": [
    {
      "title": "A real policy ended in June",
      "facts": "A fictional practice has a July 8 denial and written confirmation that the employer plan ended June 30. Medicare still lists the employer plan for July.",
      "reasoning": "The plan existed. The outstanding question is its end date in the Medicare record.",
      "action": "Ask the claims payment office how to update the end date and what follow-up the July claim requires."
    },
    {
      "title": "A similarly named plan was never held",
      "facts": "The office verifies that the insurer in the Medicare record has no matching policy and obtains a dated response. The Medicare claim still shows a denial.",
      "reasoning": "Adding an invented end date would hide the actual dispute.",
      "action": "Ask the BCRC to investigate the apparent invalid entry. Ask the claims office about the existing decision and its deadline."
    }
  ],
  "sourceLinks": [
    {
      "title": "CMS • Provider services for coordination of benefits",
      "url": "https://www.cms.gov/medicare/coordination-benefits-recovery/provider-services",
      "scope": "See the sections on claim denials and on termination and deletion of MSP records. These provider routes apply to Original Medicare."
    },
    {
      "title": "CMS • Reporting other health insurance",
      "url": "https://www.cms.gov/medicare/coordination-benefits-recovery/beneficiary-services/reporting-other-health-insurance",
      "scope": "Beneficiary reporting, sources of other coverage information and the development questionnaire. Coverage on the individual date still needs verification."
    }
  ],
  "updatedOn": "28 November 2026",
  "sourcesCheckedOn": "28 November 2026"
},
{
  "slug": "trace-a-medical-records-request",
  "title": "Medicare still requesting medical records?",
  "summary": "Compare the documentation request, packet and delivery receipt. Identify any missing pages and ask the reviewer what is still outstanding.",
  "firstCheck": "Open the request letter and the last response for that claim. Compare the request identifier, service dates, receiving office and contents of the packet. A successful fax or upload gives you a starting point. Ask whether the reviewer attached those documents to this exact request.",
  "scopeNote": "Worked setting: a CGS Jurisdiction 15 Part A hospital responding to a Medicare medical review Additional Documentation Request (ADR). Follow the issuer and instructions on the actual letter. Other review types and contractors have their own routes and timing.",
  "branches": [
    {
      "finding": "I have delivery confirmation, but the request still shows pending.",
      "action": "Locate the request and service date on the medical review dashboard. Check the submission confirmation against that record. Ask whether the reviewer matched the packet to this request, when it was received and whether anything remains outstanding.",
      "keep": "Request letter, submission confirmation, packet contents and dated status response."
    },
    {
      "finding": "The receipt refers to another request, or I cannot establish a match.",
      "action": "Compare the cover page, request reference and service period in the copy your office sent. Ask CGS to trace where that submission was attached. If it needs a new submission, use the channel and identifying cover page specified for this request and keep the new confirmation.",
      "keep": "Original request, both references, transmission details and instructions for the next submission."
    },
    {
      "finding": "The reviewer received the packet and named a missing item.",
      "action": "Compare the item requested with your saved copy page by page. Ask which document or date is still outstanding, the accepted channel and how to link it to the open request. Confirm the applicable response window before sending anything.",
      "keep": "Original packet, the reviewer’s item description, any supplemental submission and its receipt."
    },
    {
      "finding": "There is already a formal claim denial.",
      "action": "Open the decision for the line. Determine whether it cites missing records, insufficient evidence after review, or another issue. Ask the contractor which documented route applies to that decision and check the filing instructions. A response to an old open request alone may leave a claim denial unresolved.",
      "keep": "Decision and issue date, request letter, delivery evidence, available route and governing deadline.",
      "evidence": {
        "stage": "adjudicated"
      }
    },
    {
      "finding": "I have no request letter or cannot identify the reviewer.",
      "action": "Ask the requesting office for the letter, its identifier, the claim or dates under review and whether the request is still open. Use your organization’s approved channel to retrieve it. Check for a separate decision while tracing the letter.",
      "keep": "Request copy or outstanding trace, receiving office, current status and follow-up owner."
    }
  ],
  "sections": [
    {
      "title": "Match the packet to the request",
      "paragraphs": [
        "In the CGS medical review dashboard a pending request can open a response form tied to the claim. Compare those details with the letter. CGS also explains that a faxed Part A medical review response needs the request letter as its first page for routing. One confirmation for several packets can leave it unclear which request received which records."
      ],
      "sourceUrls": [
        "https://www.cgsmedicare.com/mycgs/ssi/mr/respond_pending_adrs.html",
        "https://www.cgsmedicare.com/parta/pubs/news/2024/10/cope164581.html"
      ]
    },
    {
      "title": "Check the clock for this review",
      "paragraphs": [
        "CMS describes different timeframes for different reviewers and types of review. Identify the issuer and review type, then verify the applicable timing against the letter and current instructions. Record the dates for the request, delivery and any later decision separately."
      ],
      "sourceUrls": [
        "https://www.cms.gov/data-research/monitoring-programs/medicare-fee-service-compliance-programs/medical-review-education/additional-documentation-request"
      ]
    }
  ],
  "examples": [
    {
      "title": "Fax completed, request still open",
      "facts": "A fictional hospital faxed two packets on the same afternoon. The confirmation shows a successful transmission, but only the first request shows documents.",
      "reasoning": "That receipt proves a transmission occurred. It does not identify which request contains the second packet.",
      "action": "Compare the cover pages, ask CGS to trace the second request and record the answer before deciding whether to resend."
    },
    {
      "title": "A later decision changes the task",
      "facts": "The office has a portal receipt for a hospital record packet. A newer decision says the reviewed documents did not support one billed line.",
      "reasoning": "The immediate issue is the decision on the submitted evidence. A fresh copy of the same packet may not address the stated finding.",
      "action": "Compare the finding with the actual pages sent and follow the review instructions for the decision."
    }
  ],
  "sourceLinks": [
    {
      "title": "CMS • Additional Documentation Request",
      "url": "https://www.cms.gov/data-research/monitoring-programs/medicare-fee-service-compliance-programs/medical-review-education/additional-documentation-request",
      "scope": "Matching a response to the request, accepted channels and differences among review timeframes."
    },
    {
      "title": "CGS J15 Part A • Medical review ADR update",
      "url": "https://www.cgsmedicare.com/parta/pubs/news/2024/10/cope164581.html",
      "scope": "Confirmation of receipt, fax cover pages and keeping multiple requests separate."
    },
    {
      "title": "myCGS • Respond to pending ADRs",
      "url": "https://www.cgsmedicare.com/mycgs/ssi/mr/respond_pending_adrs.html",
      "scope": "Medical Review dashboard and the claim-linked response form for a pending request."
    }
  ],
  "updatedOn": "28 November 2026",
  "sourcesCheckedOn": "28 November 2026"
}
];
export const getPublicGuide = (slug:string) => publicGuides.find(g=>g.slug===slug);

// Keep the guide directory, suggestions and search results on the same section.
export const memberRequest = {
  slug: 'find-the-claim-response',
  href: '/guides/find-the-claim-response#check-6',
  title: 'The plan asked the member for information. What if they already replied?',
  summary: 'Match the receipt to the request, check who still needs to respond and see what to ask the plan.',
};

export const remittanceExample = {
  slug: 'find-the-claim-response',
  href: '/guides/find-the-claim-response#check-4',
  title: 'How to read a Medicare remittance advice',
  summary: 'Follow a fictional two-line claim and see where group codes, reasons and remarks fit.',
};

// Only the finding and its evidence are needed by the interactive checklist.
export const checklistGuides = publicGuides.map(({ slug, title, branches }) => ({
  slug, title, branches: branches.map(({ finding, keep, evidence }) => ({ finding, keep, evidence })),
}));
export type ChecklistGuides = typeof checklistGuides;
