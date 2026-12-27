"""Revisa cómo se cuenta un guion ANTES de pagar las voces (gratis, un segundo).

Uso: python3 animacion/herramientas/revisar_tension.py episodios/short-XX-slug/frases.json [--max 72]
Mira lo que se puede medir de `FLUJO.md` §2 «Cómo se cuenta»: si Bit actúa, si hay silencios, si se para a explicar el pasado
en los primeros 15 s y si las frases se acortan al llegar al clímax. Lo demás (¿qué teme ahora quien mira?) se revisa a mano.
"""
from __future__ import annotations

import json
import re
import sys

PASADO = re.compile(r"\b(iba|iban|había|habían|estaba|estaban|esquiaba|quería|acababa|acababan|antes|se ha caído|ha salido volando|mil novecientos|dos mil \w+)\b", re.I)
PALABRAS_S = 3.35  # ritmo real de nuestras voces a tempo 1.07


def revisar(frases: list[list], maximo: float = 58) -> list[tuple[bool, str]]:
    limpio = [re.sub(r"\[.*?\]\s*", "", t) for _, _, t in frases]
    palabras = [len(t.split()) for t in limpio]
    inicio, t = [], 0.0
    for (pausa, _, _), n in zip(frases, palabras):
        t += pausa
        inicio.append(t)
        t += n / PALABRAS_S
    bit = [x for _, q, x in frases if q == "bit"]
    actua = sum("[" in x for x in bit)
    silencios = sum(p >= 0.5 for p, _, _ in frases[1:])
    pasado = [(i + 1, x) for i, x in enumerate(limpio) if inicio[i] < 15 and PASADO.search(x)]
    zona = [n for n, s in zip(palabras, inicio) if 0.45 * t <= s <= 0.85 * t]
    corta = min((sum(zona[i:i + 3]) / 3 for i in range(max(1, len(zona) - 2))), default=99)
    media = sum(palabras) / len(palabras)
    return [
        (actua >= 0.5 * len(bit), f"Bit actúa: {actua} de {len(bit)} frases con emoción (mínimo, la mitad)"),
        (silencios >= 3, f"Silencios de ≥ 0,5 s: {silencios} (mínimo 3, justo antes de los golpes)"),
        (not pasado, "Sin explicar el pasado antes del s 15" + "".join(f"\n        frase {i}: «{x}»" for i, x in pasado)),
        (corta <= 0.7 * media, f"El clímax se acorta: 3 frases seguidas de {corta:.1f} palabras de media (el guion, {media:.1f})"),
        (t <= maximo, f"Duración estimada: {t:.0f} s (tope {maximo:.0f}; otro tope: --max N)"),
    ]


if __name__ == "__main__":
    tope = float(sys.argv[sys.argv.index("--max") + 1]) if "--max" in sys.argv else 58
    res = revisar(json.load(open(sys.argv[1], encoding="utf-8")), tope)
    for ok, txt in res:
        print(f"  [{'OK  ' if ok else 'OJO '}] {txt}")
    sys.exit(0 if all(ok for ok, _ in res) else 1)
