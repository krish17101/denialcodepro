import { GuideArticle, guideMetadata } from '../GuideArticle';

const slug = 'trace-a-duplicate-claim';

export const metadata = guideMetadata(slug);

export default function Page() {
  return <GuideArticle slug={slug} />;
}
