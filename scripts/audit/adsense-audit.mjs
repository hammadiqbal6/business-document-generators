#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const required = ['about', 'contact', 'privacy', 'terms', 'methodology', 'cookies'];
const errors = [];

for (const slug of required) {
  const candidates = [
    path.join(dist, slug, 'index.html'),
    path.join(dist, `${slug}.html`),
  ];
  if (!candidates.some((p) => fs.existsSync(p))) {
    errors.push(`Missing required page: /${slug}/`);
  }
}

const privacyPath = path.join(dist, 'privacy', 'index.html');
if (fs.existsSync(privacyPath)) {
  const html = fs.readFileSync(privacyPath, 'utf8');
  if (!/adsense|google.*ads|third.party/i.test(html)) {
    errors.push('Privacy policy should mention AdSense/third-party ads');
  }
  if (!/aboutads|google\.com\/settings\/ads/i.test(html)) {
    errors.push('Privacy policy missing ad opt-out links');
  }
  if (!/Funding Choices|TCF|certified.*consent|GDPR consent message/i.test(html)) {
    errors.push('Privacy policy should describe Google’s certified GDPR CMP / Funding Choices for EEA/UK/CH');
  }
}

const cookiesPath = path.join(dist, 'cookies', 'index.html');
if (fs.existsSync(cookiesPath)) {
  const html = fs.readFileSync(cookiesPath, 'utf8');
  if (!/EEA|United Kingdom|Switzerland/i.test(html)) {
    errors.push('Cookie notice should explain EEA/UK/CH vs other-region consent UI');
  }
  if (!/Funding Choices|TCF|certified/i.test(html)) {
    errors.push('Cookie notice should name Google’s certified CMP / Funding Choices');
  }
}

const headersPath = [
  path.join(dist, '_headers'),
  path.resolve('public', '_headers'),
].find((p) => fs.existsSync(p));
if (headersPath) {
  const headers = fs.readFileSync(headersPath, 'utf8');
  const csp = headers.match(/Content-Security-Policy:[^\n]+/)?.[0] || '';
  if (!/fundingchoicesmessages\.google\.com/.test(csp)) {
    errors.push('_headers CSP must allow fundingchoicesmessages.google.com');
  }
  // Funding Choices needs connect-src as well as script/frame (GDPR message XHR).
  if (!/connect-src[^;]*fundingchoicesmessages\.google\.com/.test(csp)) {
    errors.push('_headers connect-src must include fundingchoicesmessages.google.com');
  }
}

const expectedAdsLine = 'google.com, pub-9917549241084882, DIRECT, f08c47fec0942fa0';
const adsTxtPath = path.join(dist, 'ads.txt');
const publicAdsTxtPath = path.resolve('public', 'ads.txt');
if (!fs.existsSync(publicAdsTxtPath)) {
  errors.push('Missing committed public/ads.txt');
} else {
  const publicBody = fs.readFileSync(publicAdsTxtPath, 'utf8');
  if (publicBody.charCodeAt(0) === 0xfeff || publicBody.startsWith('\uFEFF')) {
    errors.push('public/ads.txt must not start with a BOM');
  }
  if (publicBody.trim() !== expectedAdsLine) {
    errors.push(`public/ads.txt must be exactly: ${expectedAdsLine}`);
  }
}
if (!fs.existsSync(adsTxtPath)) {
  errors.push('Missing ads.txt in dist (public/ads.txt should copy on build)');
} else {
  const adsTxt = fs.readFileSync(adsTxtPath, 'utf8');
  if (adsTxt.trim() !== expectedAdsLine) {
    errors.push(`dist/ads.txt must be exactly: ${expectedAdsLine}`);
  }
  // Guard against accidental reintroduction of src/pages/ads.txt.ts alongside public/.
  if (fs.existsSync(path.resolve('src', 'pages', 'ads.txt.ts'))) {
    errors.push('Remove src/pages/ads.txt.ts — ads.txt is served only from public/ads.txt');
  }
}

const home = path.join(dist, 'index.html');
if (fs.existsSync(home)) {
  const html = fs.readFileSync(home, 'utf8');
  if (!html.includes('site-footer')) errors.push('Home missing footer navigation');
}

if (errors.length) {
  console.error('AdSense audit errors:\n' + errors.map((e) => ` - ${e}`).join('\n'));
  process.exit(1);
}
console.log('AdSense readiness audit OK');
