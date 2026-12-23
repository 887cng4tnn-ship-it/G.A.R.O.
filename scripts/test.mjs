import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { services, LANGS } from '../src/content.mjs';
import { join } from 'node:path';
execFileSync(process.execPath,['scripts/build.mjs']);
const routes=['/','/en/','/konzultace/','/en/consultation/','/soukromi/','/en/privacy/',...services.flatMap(s=>['/sluzby/'+s.cs.slug+'/','/en/services/'+s.en.slug+'/'])];
test('all pages have language, metadata, headings and valid internal paths',async()=>{
 for(const route of routes){
  const html=await readFile(join('dist',route,'index.html'),'utf8');
  assert.match(html,new RegExp('<html lang="'+(route.startsWith('/en/')?'en':'cs')+'"'));
  assert.match(html,/<h1[^>]*>.*<\/h1>/);
  assert.match(html,/<link rel="canonical"/);
  for(const [,link] of html.matchAll(/href="(\/[^"]*)"/g)){
    const path=link.split('#')[0].split('?')[0];if(!path.endsWith('/')){await stat(join('dist',path));continue}assert.ok(routes.includes(path),'invalid internal link '+path);
  }
  for(const [,src] of html.matchAll(/src="(\/[^"]*)"/g))await stat(join('dist',src));
 }
});
test('contact pages prepare email locally rather than claim submission',async()=>{
 for(const route of ['/konzultace/','/en/consultation/']){
  const html=await readFile(join('dist',route,'index.html'),'utf8');
  assert.match(html,/data-recipient="mates.sefcik@gmail.com"/);
  assert.match(html,/id="consult-form"/);
  assert.match(html,/id="copy-message"/);
  assert.match(html,/name="email" type="email" autocomplete="email" required/);
  assert.equal((html.match(/<option value=/g)||[]).length,6);
 }
 const js=await readFile('dist/site.js','utf8');assert.match(js,/mailto:/);assert.match(js,/encodeURIComponent\(message\)/);assert.doesNotMatch(js,/localStorage|fetch\(/);
});
test('optimized images and sitemap are present',async()=>{
 for(const path of ['dist/images/hero.webp','dist/images/training.webp','dist/favicon.png']){
  const s=await stat(path);assert.ok(s.size>0&&s.size<500000);
 }
 const sitemap=await readFile('dist/sitemap.xml','utf8');assert.equal((sitemap.match(/<loc>/g)||[]).length,routes.length);
});
