import { pageSeo } from '../../lib/public/page-seo';
import { AnalyticsChoice } from '../components/Analytics';
import { LegalLayout } from '../components/LegalLayout';

export const metadata = pageSeo("/privacy-policy", "Privacy Policy", "How DenialCodePro handles website feedback, search URLs, and technical information.");

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout title="Privacy Policy">
      <Section title="Website information and patient privacy">
        <p>DenialCodePro provides medical-billing educational information. Do not submit patient names, member or claim numbers, medical records, or other sensitive information through search or feedback.</p>
      </Section>
      <Section title="Search and technical records">
        <p>Typed searches run in your browser. On the results page, the search appears after the # in the address and can be saved in browser history or shared if you copy the link. The browser does not send that part of the address to our server. Existing links that use ?q= send their search term with the request and can appear in hosting logs. Use only general billing topics or code identifiers.</p>
        <p>Website delivery involves technical request information, such as an IP address and requested URL. The hosting provider processes requests to serve and protect the site. Contact us with questions about the processing of your information.</p>
      </Section>
      <Section title="Feedback and email">
        <p>Where the feedback form is enabled, your name, email address, and message are sent through Web3Forms so we can receive and respond to website feedback. If you email us directly, your email provider and ours process that correspondence.</p>
        <p>Only the DenialCodePro site owner has access to our contact mailbox. Our email service provider also processes correspondence to operate the service.</p>
        <p>We delete routine feedback emails from our mailbox within 90 days after the conversation is resolved. We may keep a note of a website correction without the sender’s personal details.</p>
        <p>On each guide, a feedback link opens your email app with the guide and selected answer in the subject. You decide whether to send the draft. Your email address is visible to us if you send it. Send only the information needed to describe a website problem. To ask about or request deletion of a message you sent, contact <a href="mailto:denialcodepro@gmail.com" className="underline">denialcodepro@gmail.com</a>. Do not send patient documents to establish your request.</p>
      </Section>
      <Section title="Analytics and advertising">
        <p>On denialcodepro.com, you can choose to share visits to our homepage, guide directory and published billing guides with Google Analytics. It is off until you choose to turn it on. Your choice is saved in this browser. You can turn it off here at any time.</p>
        <p>The checklist can use the guide and finding in the part of its address after the # sign. It uses those details in your browser. When analytics is enabled, Google receives the guide or page visited and technical information from your browser and may set analytics cookies. We do not include search terms, checklist answers or feedback in our page-view events. Preview visits are excluded. This site does not load Google AdSense. A verification tag identifies the publisher to Google. It does not serve an ad. For details about Google Analytics, read <a className="underline" href="https://policies.google.com/technologies/partner-sites">how Google uses information from sites that use its services</a>.</p>
        <AnalyticsChoice production={process.env.DCP_BUILD_OPTIONAL_ANALYTICS === 'yes'} />
      </Section>
      <Section title="Evidence checklist">
        <p>The evidence checklist uses categorical selections in the current page. Its application code does not save those selections to browser storage or submit them to a server. This does not eliminate the technical requests needed to load the website.</p>
      </Section>
      <Section title="External sources and questions">
        <p>Links to sources take you to websites with their own privacy practices. For questions about this website or your feedback, email <a href="mailto:denialcodepro@gmail.com" className="underline">denialcodepro@gmail.com</a>.</p>
      </Section>
    </LegalLayout>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"><h2 className="text-lg font-bold text-navy-800">{title}</h2><div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-600">{children}</div></section>;
}
