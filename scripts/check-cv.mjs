// Trava o build se o currículo sumir ou deixar de ser um PDF: o deploy falha e o site anterior continua no ar.
import { readFileSync } from 'node:fs';

const fail = (msg) => {
  console.error(`[currículo] ${msg}`);
  process.exit(1);
};

let pdf;
try {
  pdf = readFileSync(new URL('../public/curriculo.pdf', import.meta.url));
} catch {
  fail('public/curriculo.pdf não existe.');
}
if (pdf.subarray(0, 5).toString() !== '%PDF-') fail('public/curriculo.pdf não é um PDF.');
if (!pdf.subarray(-1024).includes('%%EOF')) fail('public/curriculo.pdf está incompleto.');

const seed = readFileSync(new URL('../src/content/seed.ts', import.meta.url), 'utf8');
if (!seed.includes("cvUrl: '/curriculo.pdf'")) fail('src/content/seed.ts não aponta para /curriculo.pdf.');

console.log('[currículo] ok');
