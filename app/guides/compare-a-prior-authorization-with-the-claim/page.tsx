import { GuideArticle, guideMetadata } from '../GuideArticle';

const slug = 'compare-a-prior-authorization-with-the-claim';

export const metadata = guideMetadata(slug);

export default function Page() {
  return <GuideArticle slug={slug} />;
}
