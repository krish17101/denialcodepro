# DenialCodePro

Public claim investigation guides for US medical billing teams. The guide content lives in [lib/public/guides.ts](lib/public/guides.ts). Search uses [lib/public/search.ts](lib/public/search.ts). Keep the guide URLs stable and the unpublished research out of the public import graph.

## Work on a preview

- Check the published Netlify deploy for [denialcode](https://app.netlify.com/projects/denialcode/deploys) before starting work. Record its branch, commit and deploy link for rollback. On 27 December 2026 the published commit was `84ee089` on `release/guide-launch-2026-11-10`.
- Start each short-lived branch from the verified release. Check the base before reviewing a diff. The default branch can differ from production.
- Use Node 24, npm and Python 3. Run `npm ci` and `npm run dev`. Keep production indexing disabled in local and preview environments. Use fictional test data only.

## Check a change

```sh
npm run typecheck
npm run test:launch
node scripts/test-public-search.js
node scripts/test-indexing-policy.js
node scripts/test-analytics.cjs
npm run build
python3 scripts/audit-built-pages.py --indexing preview
python3 scripts/audit-search-presentation.py
```

On Windows, use `python` if that is your Python 3 command. The build includes the publication checks. Netlify runs its environment-specific indexing audit using [netlify.toml](netlify.toml).

Try “member already responded” from both suggestions and submitted search. Both should reach the sixth detailed check in the claim-response guide. Try a code alone and confirm the official reference and manual notice choices remain available. Check mobile layout, keyboard navigation, section links, sources and consent settings.

## Release control

Keep automatic publishing locked during preview work. Review the preview with the owner before any production change. If a release needs to be reversed, use the recorded known-good deploy in Netlify and verify the homepage, guides, search and privacy settings. Keep AdSense submission separate from a code release.

## Editor

[![Open in Bolt](https://bolt.new/static/open-in-bolt.svg)](https://bolt.new/~/sb1-y1gqjkyu)
