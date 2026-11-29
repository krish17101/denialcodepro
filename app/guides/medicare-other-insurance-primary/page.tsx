import { GuideArticle, guideMetadata } from '../GuideArticle';

const slug = 'medicare-other-insurance-primary';

export const metadata = guideMetadata(slug);

export default function Page() {
  return <GuideArticle slug={slug} />;
}
