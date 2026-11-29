import { GuideArticle, guideMetadata } from '../GuideArticle';

const slug = 'check-coverage-on-the-service-date';

export const metadata = guideMetadata(slug);

export default function Page() {
  return <GuideArticle slug={slug} />;
}
