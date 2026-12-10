#!/usr/bin/env node
// Monta a versão publicada do site, protegida por senha.
//
// O index.html é criptografado (AES-256-GCM, chave derivada da senha com
// PBKDF2-SHA256) e embutido na página de acesso (gate/template.html). O site
// publicado não contém o conteúdo legível nem a senha: só quem digita a senha
// certa consegue decifrá-lo, no próprio navegador.
//
// Uso:
//   SITE_PASSWORD='...' node scripts/build.mjs [pasta-de-saída]
// A pasta de saída padrão é _site/. Não use a senha real em linhas de comando
// que fiquem no histórico; na publicação ela vem do secret SITE_PASSWORD.

import { createHash, webcrypto } from "node:crypto";
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = resolve(process.argv[2] || join(ROOT, "_site"));
const ITERATIONS = 600000; // recomendação da OWASP para PBKDF2-SHA256
const NON_EXECUTABLE_TYPES = ["text/plain", "application/json", "application/ld+json"];

const password = process.env.SITE_PASSWORD;
if (!password) {
  console.error("Erro: a variável SITE_PASSWORD está vazia. Configure o secret SITE_PASSWORD no repositório.");
  process.exit(1);
}

// Hashes CSP dos scripts embutidos que o navegador executa.
function scriptHashes(html) {
  const hashes = [];
  for (const m of html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)) {
    const attrs = m[1];
    if (/\ssrc=/.test(attrs)) throw new Error("Script externo encontrado; a CSP só permite scripts embutidos.");
    const type = /type="([^"]*)"/.exec(attrs);
    if (type && NON_EXECUTABLE_TYPES.includes(type[1])) continue;
    hashes.push(`'sha256-${createHash("sha256").update(m[2], "utf8").digest("base64")}'`);
  }
  return hashes;
}

// Mesmo desenho de grade usado na capa do site.
function gridSVG(n) {
  const cell = 100, pad = 4, out = [];
  out.push(`<svg viewBox="0 0 ${n * cell + pad * 2} ${n * cell + pad * 2}" xmlns="http://www.w3.org/2000/svg">`);
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++)
    out.push(`<rect x="${pad + i * cell + 6}" y="${pad + j * cell + 6}" width="${cell - 12}" height="${cell - 12}" rx="16" fill="none" stroke="#ffffff" stroke-width="2"/>`);
  for (let a = 0; a <= n; a++) for (let b = 0; b <= n; b++) {
    const x = pad + a * cell, y = pad + b * cell, s = 9;
    out.push(`<path d="M${x} ${y - s} L${x + 2} ${y - 2} L${x + s} ${y} L${x + 2} ${y + 2} L${x} ${y + s} L${x - 2} ${y + 2} L${x - s} ${y} L${x - 2} ${y - 2} Z" fill="#ffffff"/>`);
  }
  out.push("</svg>");
  return out.join("");
}

async function encrypt(plain) {
  const { subtle } = webcrypto;
  const salt = webcrypto.getRandomValues(new Uint8Array(16));
  const iv = webcrypto.getRandomValues(new Uint8Array(12));
  const base = await subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveKey"]);
  const key = await subtle.deriveKey(
    { name: "PBKDF2", salt, iterations: ITERATIONS, hash: "SHA-256" },
    base, { name: "AES-GCM", length: 256 }, false, ["encrypt"]);
  const ct = await subtle.encrypt({ name: "AES-GCM", iv }, key, new TextEncoder().encode(plain));
  const b64 = (a) => Buffer.from(a).toString("base64");
  return { v: 1, iter: ITERATIONS, salt: b64(salt), iv: b64(iv), ct: b64(ct) };
}

const source = readFileSync(join(ROOT, "index.html"), "utf8");

// A CSP do index.html é retirada do conteúdo criptografado: depois de decifrado, ele é escrito no
// mesmo documento da página de acesso, cuja CSP já vale para tudo. Uma segunda CSP ali seria
// ignorada pelo navegador e só geraria um aviso no console.
const CSP_META = /<meta http-equiv="Content-Security-Policy" content="[^"]*">\n?/;
if (!CSP_META.test(source)) throw new Error("A meta tag de CSP não foi encontrada no index.html.");
const site = source.replace(CSP_META, "");
const template = readFileSync(join(ROOT, "gate", "template.html"), "utf8");

let page = template
  .replace("{{GRID3}}", gridSVG(3))
  .replace("{{GRID2}}", gridSVG(2))
  .replace("{{PAYLOAD}}", JSON.stringify(await encrypt(site)));

// A CSP da página de acesso precisa liberar o script dela e o script do site,
// que roda no mesmo documento depois de decifrado.
const hashes = [...new Set([...scriptHashes(page), ...scriptHashes(site)])];
const csp = [
  "default-src 'none'",
  `script-src ${hashes.join(" ")}`,
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self'",
  "img-src 'self' data:",
  "base-uri 'none'",
  "form-action 'none'",
  "object-src 'none'",
].join("; ");
page = page.replace("{{CSP}}", csp);

if (/\{\{[A-Z0-9]+\}\}/.test(page)) throw new Error("Sobrou um marcador {{...}} sem preencher no template.");
if (page.includes(password)) throw new Error("A senha apareceu na página gerada; publicação cancelada.");

// Só apaga a pasta de saída se ela for uma subpasta, e não a raiz do projeto ou acima dela.
if (OUT === ROOT || ROOT.startsWith(OUT + "/") || OUT === "/") {
  throw new Error(`Pasta de saída inválida: ${OUT}`);
}
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, "index.html"), page);
writeFileSync(join(OUT, ".nojekyll"), "");
cpSync(join(ROOT, "fonts"), join(OUT, "fonts"), { recursive: true });
console.log(`Site protegido gerado em ${OUT}`);
