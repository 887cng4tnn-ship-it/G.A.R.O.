import { mkdir, writeFile, rm, cp } from 'node:fs/promises';
import { join } from 'node:path';
import { EMAIL, INSTAGRAM, BASE, LANGS, services, copy } from '../src/content.mjs';
const dist='dist';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const href=(lang,page='home',key)=> {
 const prefix=lang==='en'?'/en':'';
 if(page==='home')return prefix+'/';
 if(page==='consult')return prefix+(lang==='cs'?'/konzultace/':'/consultation/');
 if(page==='privacy')return prefix+(lang==='cs'?'/soukromi/':'/privacy/');
 if(page==='service')return prefix+(lang==='cs'?'/sluzby/':'/services/')+services.find(x=>x.key===key)[lang].slug+'/';
 return prefix+'/';
};
const other=lang=>lang==='cs'?'en':'cs';
const arrow='<span aria-hidden="true" class="arrow">↗</span>';
const logo=(lang)=>`<a class="brand" href="${href(lang)}" aria-label="GARO – ${copy[lang].home}"><img class="brand-logo" src="/images/garo-logo.webp" width="660" height="220" alt=""></a>`;
const nav=(lang,page,key)=>{const c=copy[lang],base=href(lang),alternate=href(other(lang),page,key);return `<header class="header"><div class="nav-container">${logo(lang)}<button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-nav" aria-label="${esc(c.menu)}" data-menu-open="${esc(c.menu)}" data-menu-close="${esc(c.close)}"><i></i><i></i></button><nav id="primary-nav" class="nav" aria-label="${lang==='cs'?'Hlavní navigace':'Main navigation'}"><a href="${base}#services">${c.nav[0]}</a><a href="${base}#approach">${c.nav[1]}</a><a href="${base}#about">${c.nav[2]}</a><div class="language-switch"><span class="active">${lang==='cs'?'CZ':'EN'}</span><a hreflang="${other(lang)}" href="${alternate}" aria-label="${lang==='cs'?'English':'Čeština'}">${lang==='cs'?'EN':'CZ'}</a></div><a class="btn btn-small btn-gold" href="${href(lang,'consult')}">${c.cta} ${arrow}</a></nav></div></header>`};
const footer=lang=>{const c=copy[lang];return `<footer class="footer"><div class="wrap footer-grid"><div>${logo(lang)}<p>${c.footerDescription}</p></div><div><h3>${c.nav[0]}</h3>${services.map(s=>`<a href="${href(lang,'service',s.key)}">${s[lang].title}</a>`).join('')}</div><div><h3>${c.contact}</h3><a href="mailto:${EMAIL}">${EMAIL}</a><a href="${INSTAGRAM}" target="_blank" rel="noopener noreferrer">Instagram ${arrow}</a><a href="${href(lang,'consult')}">${c.cta}</a><span>${c.contactInfo}</span></div></div><div class="wrap footer-bottom"><span>© <span data-year>2026</span> GARO · Goaltender Advancement &amp; Representation Organization</span><a href="${href(lang,'privacy')}">${c.privacy}</a></div></footer>`};
const button=(lang,text=copy[lang].cta,extra='')=>`<a class="btn btn-gold" href="${href(lang,'consult')}${extra}">${text} ${arrow}</a>`;
const serviceCard=(lang,s)=>`<a class="service-card reveal" href="${href(lang,'service',s.key)}"><div class="service-mark service-${s.key}" aria-hidden="true"><span></span></div><span class="round-arrow" aria-hidden="true">↗</span><h3>${s[lang].title}</h3><p>${s[lang].intro}</p><span class="service-link">${copy[lang].detail} <span aria-hidden="true">→</span></span></a>`;
const closing=(lang,title=copy[lang].closingTitle,lead=copy[lang].closingLead,query='')=>`<section class="closing"><div class="wrap closing-inner reveal"><div><p class="eyebrow"><span></span>${copy[lang].limited}</p><h2>${title}</h2><p>${lead}</p></div>${button(lang,copy[lang].cta,query)}</div></section>`;
function home(lang) {
 const c=copy[lang];
 return `<main id="main">
 <section class="hero"><img class="hero-photo" src="/images/hero.webp" alt="" width="1672" height="941" fetchpriority="high"><div class="hero-overlay"></div><div class="wrap hero-inner"><div class="hero-copy"><p class="eyebrow hero-reveal"><span></span>${c.heroKicker}</p><h1 class="hero-reveal">${c.heroLines[0]}<br><em>${c.heroLines[1]}</em></h1><p class="hero-lead hero-reveal">${c.heroLead}</p><div class="hero-actions hero-reveal">${button(lang)}<a class="link-light" href="#services">${c.explore} <span aria-hidden="true">↓</span></a></div></div><div class="hero-meta"><span>${c.tagline}</span><span>${c.limited}</span></div></div></section>
 <section class="services section" id="services"><div class="wrap"><div class="section-head reveal"><div><p class="eyebrow"><span></span>${c.servicesKicker}</p><h2>${c.servicesTitle}</h2></div><p>${c.servicesLead}</p></div><div class="services-grid">${services.map(s=>serviceCard(lang,s)).join('')}</div></div></section>
 <section class="approach section" id="approach"><div class="wrap approach-layout"><div class="approach-image reveal"><img src="/images/training.webp" loading="lazy" alt="${lang==='cs'?'Ilustrační záběr individuálního tréninku hokejového brankáře':'Illustrative individual hockey goaltending session'}" width="1536" height="1024"><div class="image-caption">${c.tagline}</div></div><div class="approach-copy reveal"><p class="eyebrow"><span></span>${c.approachKicker}</p><h2>${c.approachTitle}</h2><p class="section-lead">${c.approachLead}</p><ol class="steps">${c.approachPoints.map((p,i)=>`<li><span class="step-number">0${i+1}</span><div><h3>${p[0]}</h3><p>${p[1]}</p></div></li>`).join('')}</ol>${button(lang)}</div></div></section>
 <section class="founder section" id="about"><div class="wrap founder-layout"><figure class="founder-visual reveal"><img class="founder-portrait" src="/images/founder-on-ice.jpg" alt="${lang==='cs'?'Matěj Šefčík v brankářské výstroji na ledě':'Matěj Šefčík on the ice in goaltending equipment'}" width="1344" height="896" loading="lazy"></figure><div class="founder-profile reveal"><div class="founder-intro"><p class="eyebrow"><span></span>${c.founderKicker}</p><h2>${c.founderTitle}</h2><p class="founder-role">${c.founderRole}</p><p class="section-lead">${c.founderLead}</p><a class="inline-link" href="${INSTAGRAM}" target="_blank" rel="noopener noreferrer">Instagram ${arrow}</a></div></div><div class="experience reveal">${c.founderDetails.map(group=>`<section class="career-group"><h3>${group[0]}</h3><div class="career-entries">${group[1].map(p=>`<div><span>${p[0]}</span><strong>${p[1]}</strong></div>`).join('')}</div></section>`).join('')}</div></div></section>
 ${closing(lang)}</main>`;
}
function service(lang,key) {
 const s=services.find(x=>x.key===key), d=s[lang],c=copy[lang];
 return `<main id="main"><section class="detail-hero"><img src="/images/${key==='ice'||key==='off'?'training':'hero'}.webp" alt="" width="1672" height="1005" fetchpriority="high"><div class="detail-shade"></div><div class="wrap detail-hero-content"><a class="breadcrumb" href="${href(lang)}#services">← ${c.serviceBack}</a><p class="eyebrow"><span></span>${c.servicesKicker}</p><h1>${d.title}<em>.</em></h1><p>${d.intro}</p>${button(lang,c.cta,'?interest='+key)}</div></section>
 <section class="section"><div class="wrap service-detail"><div class="service-detail-intro reveal"><p class="eyebrow"><span></span>${c.serviceScope}</p><h2>${d.title}</h2><p class="section-lead">${d.lead}</p></div><div class="detail-list reveal">${d.items.map((p,i)=>`<article><span aria-hidden="true">0${i+1}</span><div><h3>${p[0]}</h3><p>${p[1]}</p></div></article>`).join('')}<p class="outcome">${d.outcome}</p></div></div></section>
 ${closing(lang,c.serviceCta,c.serviceCtaText,'?interest='+key)}
 <section class="section related"><div class="wrap"><h2>${c.serviceOther}</h2><div class="services-grid related-grid">${services.filter(x=>x.key!==key).map(x=>serviceCard(lang,x)).join('')}</div></div></section></main>`;
}
function consult(lang) {
 const c=copy[lang];
 return `<main id="main"><section class="section consult-section"><div class="wrap consult-grid"><div class="consult-intro"><p class="eyebrow"><span></span>${c.limited}</p><h1>${c.consultTitle}</h1><p class="section-lead">${c.consultLead}</p><div class="contact-details"><h2>${c.formDirect}</h2><a href="mailto:${EMAIL}">${EMAIL} ${arrow}</a><a href="${INSTAGRAM}" target="_blank" rel="noopener noreferrer">Instagram · @mates.sefcik ${arrow}</a><p>${c.contactInfo}. ${c.contactNote}</p></div></div><form class="consult-form" id="consult-form" data-recipient="${EMAIL}" data-subject="${esc(c.formSubject)}" data-prepared="${esc(c.formPrepared)}" data-copied="${esc(c.copied)}" data-copy-failed="${esc(c.copyFailed)}"><h2>${c.formTitle}</h2><p class="form-hint">${c.formHint}</p>
 <label for="contact-name">${c.formName}</label><input id="contact-name" name="name" autocomplete="name" required maxlength="120">
 <label for="contact-email">${c.formEmail}</label><input id="contact-email" name="email" type="email" autocomplete="email" required maxlength="180">
 <div class="form-row"><div><label for="birth-year">${c.formYear}</label><input id="birth-year" type="number" name="year" min="1990" max="2026" inputmode="numeric"></div><div><label for="club">${c.formClub}</label><input id="club" name="club" maxlength="120"></div></div>
 <label for="interest">${c.formInterest}</label><select id="interest" name="interest"><option value="all">${c.formInterestAll}</option>${services.map(s=>`<option value="${s.key}">${s[lang].title}</option>`).join('')}</select>
 <label for="message">${c.formMessage}</label><textarea id="message" name="message" rows="5" required maxlength="1600"></textarea>
 <button type="submit" class="btn btn-gold form-submit">${c.formButton} ${arrow}</button><p class="form-note">${c.formNote} <a href="${href(lang,'privacy')}">${c.privacy}</a></p>
 <div class="prepared-message" hidden id="prepared"><p id="form-status" role="status"></p><textarea id="prepared-text" readonly rows="6" aria-label="${c.copy}"></textarea><button type="button" class="btn btn-outline" id="copy-message">${c.copy}</button></div>
 <noscript><p><a href="mailto:${EMAIL}">${c.formDirect}: ${EMAIL}</a></p></noscript></form></div></section></main>`;
}
const privacy=lang=>`<main id="main"><section class="section legal"><div class="wrap"><h1>${copy[lang].privacyTitle}</h1>${copy[lang].privacyBody.map(p=>`<p>${p}</p>`).join('')}<a class="inline-link" href="mailto:${EMAIL}">${EMAIL} ${arrow}</a></div></section></main>`;
async function page(lang,type,key) {
 const c=copy[lang],s=services.find(x=>x.key===key)?.[lang];
 let title=type==='home'?'GARO | Goaltender Advancement & Representation Organization':(type==='service'?s.title:type==='consult'?c.formTitle:type==='privacy'?c.privacyTitle:c.notFound)+' | GARO';
 const description=type==='home'?c.heroLead:type==='service'?s.intro:type==='consult'?c.consultLead:c.footerDescription;
 let content=type==='home'?home(lang):type==='service'?service(lang,key):type==='consult'?consult(lang):type==='privacy'?privacy(lang):`<main id="main"><section class="section legal"><div class="wrap"><h1>${c.notFound}</h1><a class="btn btn-gold" href="${href(lang)}">${c.backHome}</a></div></section></main>`;
 const path=href(lang,type,key),alt=href(other(lang),type,key);
 const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#111110"><title>${esc(title)}</title><meta name="description" content="${esc(description)}"><meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:image" content="${BASE}/images/hero.webp"><link rel="canonical" href="${BASE}${path}"><link rel="alternate" hreflang="${lang}" href="${BASE}${path}"><link rel="alternate" hreflang="${other(lang)}" href="${BASE}${alt}"><link rel="icon" type="image/png" href="/favicon.png"><link rel="stylesheet" href="/styles.css"><script defer src="/site.js"></script></head><body><a class="skip" href="#main">${lang==='cs'?'Přeskočit na obsah':'Skip to content'}</a>${nav(lang,type,key)}${content}${footer(lang)}</body></html>`;
 const filename=type==='404'?join(dist,'404.html'):join(dist,path,'index.html');
 await mkdir(join(filename,'..'),{recursive:true});await writeFile(filename,html);
}
await rm(dist,{recursive:true,force:true});await mkdir(dist,{recursive:true});await cp('public',dist,{recursive:true});
for(const lang of LANGS){await page(lang,'home');for(const s of services)await page(lang,'service',s.key);await page(lang,'consult');await page(lang,'privacy')}
await page('cs','404');
const urls=LANGS.flatMap(lang=>[href(lang),href(lang,'consult'),href(lang,'privacy'),...services.map(s=>href(lang,'service',s.key))]);
await writeFile(join(dist,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(u=>'<url><loc>'+BASE+u+'</loc></url>').join('')+'</urlset>');
await writeFile(join(dist,'robots.txt'),'User-agent: *\nAllow: /\nSitemap: '+BASE+'/sitemap.xml\n');
console.log('Built '+urls.length+' GARO pages in Czech and English.');
