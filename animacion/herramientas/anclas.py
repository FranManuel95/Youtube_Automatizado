"""Anclas de tiempo de escenas.json (misma semántica que src/short/anclas.ts).

{"t": 3.2} segundo absoluto · {"f": 7} inicio de la frase 7 · {"f": 7, "fin": true} su final ·
{"f": 7, "p": "revienta"} inicio de la 1.ª palabra que case con la regex (sin tildes, minúsculas) ·
{"total": true} final del vídeo · "s": desplazamiento en segundos · "k": fotogramas extra (a 30 fps).
"""

from __future__ import annotations

import json
import re
import unicodedata
from pathlib import Path


def _normal(w: str) -> str:
    return "".join(c for c in unicodedata.normalize("NFD", w.lower()) if unicodedata.category(c) != "Mn")


class Anclas:
    def __init__(self, linea_tiempo: Path, palabras: Path | None, cola: float, fps: int = 30) -> None:
        lt = json.loads(linea_tiempo.read_text(encoding="utf-8"))
        self.frases = lt["frases"]
        self.total = lt["duracion"] + cola
        self.fps = fps
        self.pal: dict[int, list[dict]] = {}
        if palabras and palabras.exists():
            for fr in json.loads(palabras.read_text(encoding="utf-8"))["frases"]:
                self.pal[fr["i"]] = fr["palabras"]

    def __call__(self, a: dict) -> float:
        if a.get("total"):
            t = self.total
        elif "t" in a:
            t = float(a["t"])
        else:
            fr = self.frases[a["f"]]
            t = fr["fin"] if a.get("fin") else fr["inicio"]
            if a.get("p"):
                rx = re.compile(a["p"], re.I)
                w = next((x for x in self.pal.get(a["f"], []) if rx.search(_normal(x["w"]))), None)
                if w is None:
                    raise ValueError(f"ancla: «{a['p']}» no está en la frase {a['f']}")
                t = w["fin"] if a.get("fin") else w["ini"]
        return t + a.get("s", 0.0) + a.get("k", 0) / self.fps
