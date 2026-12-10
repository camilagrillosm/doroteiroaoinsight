#!/usr/bin/env python3
"""Mantém a Content Security Policy (CSP) do index.html em dia.

A CSP só permite rodar os scripts embutidos cujo hash SHA-256 está listado
nela. Se um script do index.html mudar, o hash muda e o navegador bloqueia
o script. Este programa recalcula os hashes.

Uso:
  python3 scripts/csp.py           # atualiza a CSP no index.html
  python3 scripts/csp.py --check   # só confere; sai com erro se estiver desatualizada
"""
import base64
import hashlib
import re
import sys
from pathlib import Path

ARQUIVO = Path(__file__).resolve().parent.parent / "index.html"

# Scripts com estes tipos não são executados pelo navegador e não precisam de hash.
TIPOS_NAO_EXECUTAVEIS = ("text/plain", "application/json", "application/ld+json")

POLITICA = (
    "default-src 'none'; "
    "script-src {hashes}; "
    "style-src 'self' 'unsafe-inline'; "
    "font-src 'self'; "
    "img-src 'self' data:; "
    "base-uri 'none'; "
    "form-action 'none'; "
    "object-src 'none'"
)

META_RE = re.compile(r'<meta http-equiv="Content-Security-Policy" content="[^"]*">')
SCRIPT_RE = re.compile(r"<script(?P<attrs>[^>]*)>(?P<corpo>.*?)</script>", re.S)


def hashes_dos_scripts(html: str) -> list[str]:
    hashes = []
    for m in SCRIPT_RE.finditer(html):
        attrs = m.group("attrs")
        if "src=" in attrs:
            raise SystemExit("Script externo encontrado; a CSP só permite scripts embutidos.")
        tipo = re.search(r'type="([^"]*)"', attrs)
        if tipo and tipo.group(1) in TIPOS_NAO_EXECUTAVEIS:
            continue
        digest = hashlib.sha256(m.group("corpo").encode("utf-8")).digest()
        hashes.append("'sha256-" + base64.b64encode(digest).decode() + "'")
    return hashes


def meta_esperada(html: str) -> str:
    politica = POLITICA.format(hashes=" ".join(hashes_dos_scripts(html)))
    return f'<meta http-equiv="Content-Security-Policy" content="{politica}">'


def main() -> None:
    html = ARQUIVO.read_text(encoding="utf-8")
    atual = META_RE.search(html)
    if not atual:
        raise SystemExit("A meta tag de CSP não foi encontrada no index.html.")
    esperada = meta_esperada(html)
    if atual.group(0) == esperada:
        print("CSP em dia.")
        return
    if "--check" in sys.argv:
        raise SystemExit(
            "A CSP do index.html está desatualizada (um script mudou). "
            "Rode: python3 scripts/csp.py"
        )
    ARQUIVO.write_text(html.replace(atual.group(0), esperada), encoding="utf-8")
    print("CSP atualizada.")


if __name__ == "__main__":
    main()
