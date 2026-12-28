const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const cache = new Map();
function load(file) {
 file = path.resolve(__dirname, '..', file);
 if(cache.has(file)) return cache.get(file).exports;
 const mod = {exports:{}}; cache.set(file,mod);
 const source = ts.transpileModule(fs.readFileSync(file,'utf8'), {compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX,target:ts.ScriptTarget.ES2020}}).outputText;
 const resolve = name => {
  if(name === 'next/navigation') return {notFound:()=>assert.fail('Expected a published guide')};
  if(name === 'next/link') return {__esModule:true,default:({children,...props})=>React.createElement('a',props,children)};
  if(name.startsWith('.')) {const base=path.resolve(path.dirname(file),name);return load(['.ts','.tsx'].map(e=>base+e).find(p=>fs.existsSync(p)));}
  return require(name);
 };
 new Function('require','module','exports',source)(resolve,mod,mod.exports); return mod.exports;
}
const {searchGuides,isCodeQuery,normalizeQuery,codeReferences}=load('lib/public/search.ts');
const {SearchResults}=load('app/components/v3/SearchResults.tsx');
const {SearchBox}=load('app/components/v3/SearchBox.tsx');
let count=0;
function test(name,fn){fn();count++;console.log('PASS '+name);}
for(const [query,slug] of [['appeal deadline','build-a-deadline-evidence-record'],['corrected claim','choose-a-correction-or-review'],['clearinghouse rejection','find-the-claim-response'],['ERA','find-the-claim-response'],['late filing','build-a-deadline-evidence-record'],['replacement','choose-a-correction-or-review'],['workers comp','workers-comp-medical-claim'],['work injury','workers-comp-medical-claim'],['coverage ended','check-coverage-on-the-service-date'],['inactive eligibility','check-coverage-on-the-service-date'],['COBRA','check-coverage-on-the-service-date']])test('ranking: '+query,()=>assert.equal(searchGuides(query)[0].slug,slug));
for(const q of ['CO-29','carc 16','N123','96'])test('code is not a guide match: '+q,()=>{assert(isCodeQuery(q));assert.equal(searchGuides(q).length,0);});
test('case and whitespace',()=>assert.deepEqual(searchGuides('  CORRECTED CLAIM  '),searchGuides('corrected claim')));
test('empty query',()=>assert.equal(searchGuides('   ').length,0));
test('unrelated query',()=>assert.equal(searchGuides('pancakes').length,0));
test('stop words alone',()=>assert.equal(searchGuides('how do i').length,0));
test('incidental denial wording alone cannot match an unsupported issue', () => assert.equal(searchGuides('unbundling penalty denied').length, 0));
for (const query of ['payer never received claim', 'claim not on file', 'claim was not received', 'insurance cannot find the claim']) {
  test('trace original submission: ' + query, () => assert.equal(searchGuides(query)[0]?.slug, 'find-the-claim-response'));
}
for (const query of ['how to resolve duplicate claim denial', 'claim billed twice', 'duplicate claim']) {
  test('find the original claim: ' + query, () => assert.equal(searchGuides(query)[0]?.slug, 'trace-a-duplicate-claim'));
}
for (const query of ['prior authorization approved but claim denied', 'missing prior authorization', 'preauthorization', 'UTN']) {
  test('find the hospital outpatient authorization guide: ' + query, () => assert.equal(searchGuides(query)[0]?.slug, 'compare-a-prior-authorization-with-the-claim'));
}
test('short denied-claim query still finds the response guide', () => assert.equal(searchGuides('claim denied')[0]?.slug, 'find-the-claim-response'));
test('description query opens the official reference', () => assert(isCodeQuery('co 19 denial code description')));
test('query length bounded',()=>assert.equal(normalizeQuery('x'.repeat(500)).length,180));
const render = query => renderToStaticMarkup(React.createElement(SearchResults,{query}));
test('unmatched suggestions labeled honestly',()=>{const html=render('pancakes');assert(html.includes('No matching guide found'));assert(html.includes('What does your notice say?'));});
test('code query has scope notice',()=>assert(render('CO-29').includes('not an interpretation of that code')));
for (const [q,id,list] of [['CO-19','19','claim-adjustment-reason-codes'],['co 22 denial code','22','claim-adjustment-reason-codes'],['RARC MA01','MA01','remittance-advice-remark-codes']]) test('official source for '+q,()=>{const html=render(q);assert(html.includes('https://x12.org/codes/'+list));assert(html.includes('<strong>'+id+'</strong>'));});
test('identifier-like patient number is not a code',()=>assert(!isCodeQuery('123456789')));
test('empty search browses guides',()=>assert(render('').includes('Browse the available guides')));
test('query escaped in rendered output',()=>{const html=render('<img src=x onerror=alert(1)> deadline');assert(!html.includes('<img'));assert(html.includes('&lt;img'));});
test('search retains input and omits raw text from a fallback GET',()=>{const html=renderToStaticMarkup(React.createElement(SearchBox,{initialQuery:'corrected claim'}));assert(html.includes('value="corrected claim"'));assert(html.includes('method="get"'));assert(!html.includes('name="q"'));assert(html.includes('>Search</button>'));});
const published = new Set(load('lib/public/guides.ts').publicGuides.map(g => g.slug));
const newCases = [
 ['insurance cant find my claim', 'find-the-claim-response'],
 ["insurance can’t find my claim", 'find-the-claim-response'],
 ['payer says another insurance is primary', 'medicare-other-insurance-primary'],
 ['coordination of benefits denial', 'medicare-other-insurance-primary'],
 ['medical records already sent but claim denied', 'trace-a-medical-records-request'],
 ['additional documentation request', 'trace-a-medical-records-request'],
 ['duplicate cliam', 'trace-a-duplicate-claim'],
 ['prior auth denied after approval', 'compare-a-prior-authorization-with-the-claim'],
];
for (const [query, slug] of newCases) test('visitor wording: ' + query, () => {
  const results = searchGuides(query);
  assert.equal(results[0]?.slug, slug);
  assert(results.every(g => published.has(g.slug)));
});
for (const [query, expected] of [
 ['What does CO-19 mean?', ['19']], ['CO-19 with N123', ['19','N123']],
 ['CO-19 / CO19', ['19']], ['What do CO-19 and N123 mean?', ['19','N123']],
 ['my account number is 19', []], ['CO-19 and no receipt', []],
]) test('parse complete expression: ' + query, () => assert.deepEqual(codeReferences(query).map(r => r.id), expected));
for (const query of ['medical records retention', 'how long should we keep medical records', 'how do I obtain my medical records']) {
  test('unsupported records question: ' + query, () => {
    assert.equal(searchGuides(query).length, 0);
    assert(render(query).includes('obtaining personal copies'));
  });
}
test('multiple codes open their respective official lists', () => {
  const html = render('CO-19 with N123');
  assert(html.includes('claim-adjustment-reason-codes') && html.includes('remittance-advice-remark-codes'));
});
const {memberRequest, getPublicGuide} = load('lib/public/guides.ts');
const target = 'href="' + memberRequest.href + '"';
const typeahead = initialQuery => renderToStaticMarkup(React.createElement(SearchBox, {initialQuery}));
for (const query of [
  "member already responded",
  "waiting for information from patient",
  "payer needs information from member",
  "patient information requested",
  "claim denied when patient did not respond",
  "member questionnaire",
  "patient already responded",
  "patient didn’t respond",
  "  MEMBER    ALREADY   REPLIED  ",
  "response from the subscriber",
  "the plan asked the member for more information",
  "patient has not replied",
]) test('member request in suggestions and results: ' + query, () => {
  assert.equal(searchGuides(query)[0]?.slug, memberRequest.slug);
  assert(typeahead(query).includes(target));
  const html = render(query);
  assert(!html.includes('No matching guide found'));
  assert(html.includes(target) && html.includes(memberRequest.title));
});
for (const query of ['member ID', 'patient refund', 'member', 'patient', 'subscriber number']) {
  test('a role alone cannot trigger member guidance: ' + query, () => {
    assert.equal(searchGuides(query).length, 0);
    assert(!typeahead(query).includes(target));
  });
}
for (const query of ['PR-227', 'pr227 denial code', 'pr 227 denial code', 'pr-227 denial code']) {
  test('code still offers manual notice choices: ' + query, () => {
    assert.equal(searchGuides(query).length, 0);
    assert(!typeahead(query).includes(target));
    const html = render(query);
    assert(html.includes('https://x12.org/codes/claim-adjustment-reason-codes'));
    assert(html.includes('<strong>227</strong>'));
    assert(html.includes('What does your notice say?'));
    assert(html.indexOf('What does your notice say?') < html.indexOf(target));
    assert(html.includes('not an interpretation of that code'));
  });
}
test('records access remains outside the member request workflow', () => {
  const query = 'how do I obtain my medical records after the member already replied';
  assert.equal(searchGuides(query).length, 0);
  assert(render(query).includes('obtaining personal copies'));
});
test('directory and member search point to a rendered, sourced section', () => {
  const directory = load('app/guides/page.tsx').default;
  const {GuideArticle} = load('app/guides/GuideArticle.tsx');
  assert(renderToStaticMarkup(React.createElement(directory)).includes(target));
  const guide = getPublicGuide(memberRequest.slug);
  const section = guide.sections[5];
  assert.equal(memberRequest.href, '/guides/' + guide.slug + '#check-6');
  assert(section.title.includes('member'));
  const html = renderToStaticMarkup(React.createElement(GuideArticle, {slug:guide.slug}));
  assert(html.includes('id="check-6"') && html.includes(section.title));
  assert.equal(section.steps.length, 3);
  assert(html.includes(section.question));
  assert(section.sourceUrls.length >= 2);
  for (const url of section.sourceUrls) {
    assert(guide.sourceLinks.some(ref => ref.url === url));
    assert(html.includes('href="' + url + '"'));
  }
});
const {guideCases} = load('lib/public/guide-cases.ts');
const {searchGuideLinks} = load('lib/public/search.ts');
const {GuideArticle} = load('app/guides/GuideArticle.tsx');
const home = renderToStaticMarkup(React.createElement(load('app/page.tsx').default));
const directory = renderToStaticMarkup(React.createElement(load('app/guides/page.tsx').default));
const situations = {
  'trace-a-duplicate-claim': 'duplicate claim but no payment',
  'build-a-deadline-evidence-record': 'which date counts for timely filing?',
  'compare-a-prior-authorization-with-the-claim': 'authorization matches but claim still denied',
  'find-the-claim-response': 'payer received fewer units',
  'choose-a-correction-or-review': 'wrong place of service',
  'check-coverage-on-the-service-date': 'last covered day',
  'medicare-other-insurance-primary': 'Medicare still denied after COB update',
  'trace-a-medical-records-request': 'signed order missing from the packet',
  'workers-comp-medical-claim': 'workers comp case pending',
};
test('each published guide has its own fictional comparison', () => {
  assert.equal(guideCases.length, published.size);
  assert.deepEqual(new Set(guideCases.map(c => c.slug)), published);
  assert.equal(new Set(guideCases.map(c => c.ask)).size, published.size);
});
test('homepage offers safe search, both case controls and a working first link', () => {
  assert(home.includes('aria-label="Previous example"') && home.includes('aria-label="Next example"'));
  assert(home.includes('href="/guides/' + guideCases[0].slug + '#compare-records"'));
  assert(home.includes('Leave out patient details') && !home.includes('name="q"'));
  assert(home.includes('href="/tools/evidence-checklist"'));
});
for (const item of guideCases) {
  const path = '/guides/' + item.slug;
  const href = path + '#compare-records';
  test('topic and example navigation: ' + item.slug, () => {
    assert(home.includes('href="' + path + '"'));
    assert(directory.includes('href="' + href + '"'));
    assert.equal(searchGuideLinks(item.topic)[0]?.slug, item.slug);
    for (const q of [item.title, situations[item.slug]]) {
      assert.equal(searchGuideLinks(q)[0]?.href, href);
      assert(typeahead(q).includes('href="' + href + '"'));
      assert(render(q).includes('href="' + href + '"'));
    }
  });
  test('record comparison and next step: ' + item.slug, () => {
    const guide = getPublicGuide(item.slug);
    const html = renderToStaticMarkup(React.createElement(GuideArticle, {slug:item.slug}));
    assert.equal((html.match(/<h1\b/g) || []).length, 1);
    const ids = Array.from(html.matchAll(/\sid="([^"]+)"/g), match => match[1]);
    assert.equal(new Set(ids).size, ids.length);
    for (const match of html.matchAll(/href="#([^"]+)"/g)) assert(ids.includes(match[1]), match[1]);
    const comparison = html.split('id="compare-records"')[1]?.split('</section>')[0];
    assert(comparison && comparison.includes('Fictional case'));
    assert.equal(item.records.length, 2);
    assert(item.records.flat().every(text => comparison.includes(text)));
    assert(comparison.includes(item.ask) && comparison.includes('Copy question'));
    assert(guide.branches[item.finding - 1]);
    assert(comparison.includes('href="#finding-' + item.finding + '"'));
    for (const source of guide.sourceLinks) assert(html.includes('href="' + source.url + '"'));
  });
}
test('code and records access guards run before case matching', () => {
  for (const q of ['PR-227', 'CO-19', 'how do I obtain my medical records with a signed order missing from the packet']) {
    assert.equal(searchGuideLinks(q).length, 0);
  }
});
test('submitted searches show the case once with both record details', () => {
  const query = 'payer received fewer units';
  const input = renderToStaticMarkup(React.createElement(SearchBox, {initialQuery: query, submitted: true}));
  assert(!input.includes('Suggested guides'));
  assert(!input.includes('No matching guide yet'));
  assert(typeahead(query).includes('Suggested guides'));
  const result = input + render(query);
  assert.equal(result.split('/guides/find-the-claim-response#compare-records').length - 1, 1);
  assert(result.includes('Two units on the service line') && result.includes('One unit on the same line'));
});
test('a result links the entire card with a distinct accessible name and description', () => {
  const html = render('payer received fewer units');
  const card = html.match(/<a [^>]*href="\/guides\/find-the-claim-response#compare-records"[^>]*>[\s\S]*?<\/a>/)?.[0];
  assert(card && card.includes('Two different unit counts') && card.includes('One unit on the same line'));
  assert(card.includes('aria-labelledby="result-find-the-claim-response"') && card.includes('id="result-find-the-claim-response"'));
  assert(card.includes('aria-describedby="summary-find-the-claim-response"') && card.includes('id="summary-find-the-claim-response"'));
});
const {searchParts} = load('lib/public/search.ts');
const {remittanceExample, publicGuides} = load('lib/public/guides.ts');
for (const [query, ids, words, href] of [
  ['PR-227: member already responded', ['227'], 'member already responded', memberRequest.href],
  ['PR 227 denial code member questionnaire', ['227'], 'member questionnaire', memberRequest.href],
  ['duplicate claim CO-19', ['19'], 'duplicate claim', '/guides/trace-a-duplicate-claim'],
  ['CO-19 / N123 — timely filing', ['19','N123'], 'timely filing', '/guides/build-a-deadline-evidence-record'],
  ['RARC MA01, payer received fewer units', ['MA01'], 'payer received fewer units', '/guides/find-the-claim-response#compare-records'],
  ['coverage ended: CARC 16 + N123', ['16','N123'], 'coverage ended', '/guides/check-coverage-on-the-service-date'],
]) test('match the wording independently of the reference: ' + query, () => {
  const parts = searchParts(query);
  assert.deepEqual(parts.refs.map(r => r.id), ids);
  assert.equal(parts.words, words);
  assert.deepEqual(searchGuideLinks(query), searchGuideLinks(words));
  assert.equal(searchGuideLinks(query)[0]?.href, href);
  const html = render(query);
  assert(typeahead(query).includes('href="' + href + '"'));
  assert(html.includes('href="' + href + '"') && html.includes('Guide matches use only the words'));
  for (const ref of parts.refs) assert(html.includes('href="' + ref.url + '"'));
  assert(!html.includes('No matching guide found'));
});
for (const q of ['claim 227', '227 member already responded', 'member ID 12345678', 'received $19', '12/21/2026 coverage ended', 'PR-123456 duplicate claim', 'patient 123 CO-19 on file', 'CO-19X duplicate claim']) {
  test('do not extract numbers or fragments: ' + q, () => assert.deepEqual(searchParts(q).refs, []));
}
test('same reason with two different groups keeps both groups', () => {
  const q = 'PR-19 / CO-19 / CO19';
  assert.deepEqual(searchParts(q).refs.map(r => r.group), ['PR', 'CO']);
  assert(render(q).includes('https://x12.org/codes/claim-adjustment-group-codes'));
  assert(!searchGuideLinks(q).length);
});
test('unsupported words never turn a code into a recommendation', () => {
  assert.equal(searchGuideLinks('PR-227 pancakes').length, 0);
  assert(render('PR-227 pancakes').includes('No guide matched'));
  assert(render('CO-19 how do I obtain my medical records').includes('obtaining personal copies'));
});
test('mixed search never sends the description to an official list', () => {
  const html = render('CO-19 member already responded <script>');
  const links = Array.from(html.matchAll(/<a [^>]*href="https:\/\/x12.org[^>]*>/g), m => m[0]);
  assert.equal(links.length, 2);
  assert(links.every(a => a.includes('no-referrer') && !a.includes('responded') && !a.includes('?')));
  assert(!html.includes('<script>'));
});
for (const q of ['how to read a remittance advice', 'CARC vs RARC', 'ERA', 'read a Medicare remittance']) {
  test('read an example: ' + q, () => {
    assert.equal(searchGuideLinks(q)[0].href, remittanceExample.href);
    assert(render(q).includes(remittanceExample.href));
  });
}
test('the article shows a sourced remittance example on the linked section only', () => {
  const html = renderToStaticMarkup(React.createElement(GuideArticle, {slug: remittanceExample.slug}));
  const section = html.split('id="check-4"')[1].split('</section>')[0];
  assert(section.includes('cms.gov/') && section.includes('remittance-advice'));
  assert(section.includes('Line 2') && section.includes('$40') && section.includes('RARC'));
  assert(section.includes('<summary>') && section.includes('Copy this question'));
  assert(directory.includes(remittanceExample.href) && render('CO-19').includes(remittanceExample.href));
});
test('guide directory renders every article and filter before hydration', () => {
  assert(directory.includes('role="search"') && !directory.includes('name="q"'));
  assert(directory.includes('Filter guides by topic') && directory.includes('aria-pressed="true"'));
  for (const guide of publicGuides) assert(directory.includes('href="/guides/' + guide.slug + '"'));
  for (const group of new Set(guideCases.map(c => c.group))) assert(directory.includes('>' + group.replace(/&/g, '&amp;') + '</button>'));
});
test('all guide metadata uses the correct canonical URL and distinct descriptions', () => {
  const {guideMetadata} = load('app/guides/GuideArticle.tsx');
  assert.equal(new Set(publicGuides.map(g => g.summary)).size, publicGuides.length);
  assert.equal(new Set(publicGuides.map(g => g.title)).size, publicGuides.length);
  for (const g of publicGuides) {
    const meta = guideMetadata(g.slug);
    assert.equal(meta.alternates.canonical, 'https://denialcodepro.com/guides/' + g.slug);
    assert(meta.title.absolute.includes(g.title));
    assert.equal(meta.description, g.summary);
    assert.equal(meta.openGraph.description, g.summary);
  }
});
console.log(JSON.stringify({passed:count,failed:0,scope:'Search ranking, scope, escaping and server-rendered controls; not browser interaction tests'}));
