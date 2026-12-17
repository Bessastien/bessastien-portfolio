// Génère dist/.../_headers avec une CSP basée sur les hashes des scripts inline.
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = 'dist/bessastien-portfolio/browser';

function walk(dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') ? [p] : [];
  });
}

const hashes = new Set();
const re = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
for (const file of walk(root)) {
  const html = readFileSync(file, 'utf8');
  for (const m of html.matchAll(re)) {
    const attrs = m[1];
    if (/\bsrc\s*=/.test(attrs)) continue;
    const type = /\btype\s*=\s*["']?([^"'\s>]+)/i.exec(attrs)?.[1]?.toLowerCase();
    if (type && type !== 'module' && type !== 'text/javascript') continue; // données (ng-state)
    if (!m[2].trim()) continue;
    hashes.add(`'sha256-${createHash('sha256').update(m[2]).digest('base64')}'`);
  }
  if (/<[a-z][^>]*\son(?:load|click|error|[a-z]+)\s*=/i.test(html.replace(re, ''))) {
    console.warn(`Attribut d'évènement inline détecté dans ${file}`);
  }
}

const csp = [
  `default-src 'self'`,
  `script-src 'self' ${[...hashes].sort().join(' ')}`,
  `style-src 'self' 'unsafe-inline'`,
  `img-src 'self' data:`,
  `font-src 'self'`,
  `connect-src 'self'`,
  `form-action 'self'`,
  `frame-ancestors 'none'`,
  `base-uri 'self'`,
  `object-src 'none'`,
  `upgrade-insecure-requests`,
].join('; ');

const headers = `/*
  Content-Security-Policy: ${csp}
  Strict-Transport-Security: max-age=63072000; includeSubDomains
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()
  X-Frame-Options: DENY
  Cross-Origin-Opener-Policy: same-origin
`;
writeFileSync(join(root, '_headers'), headers);
console.log(`_headers écrit (${hashes.size} hashes de scripts inline).`);
