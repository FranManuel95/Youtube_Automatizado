"""Crea un .srt a partir de linea_tiempo.json (frases partidas en bloques de <=12 palabras)."""

from __future__ import annotations

import json
import sys
from pathlib import Path

MAX = 12


def ts(t: float) -> str:
    ms = int(round(t * 1000))
    h, ms = divmod(ms, 3_600_000)
    m, ms = divmod(ms, 60_000)
    s, ms = divmod(ms, 1000)
    return f"{h:02}:{m:02}:{s:02},{ms:03}"


def main(lt_path: str, salida: str) -> None:
    lt = json.loads(Path(lt_path).read_text(encoding="utf-8"))
    bloques = []
    for e in lt["escenas"]:
        for fr in e["frases"]:
            pal = fr["palabras"]
            n = max(1, -(-len(pal) // MAX))
            tam = -(-len(pal) // n)
            for i in range(0, len(pal), tam):
                trozo = pal[i : i + tam]
                bloques.append((trozo[0]["s"], trozo[-1]["e"], " ".join(p["w"] for p in trozo)))
    lineas = []
    for i, (s, e, t) in enumerate(bloques, 1):
        lineas += [str(i), f"{ts(s)} --> {ts(e)}", t, ""]
    Path(salida).write_text("\n".join(lineas), encoding="utf-8")
    print(f"{len(bloques)} subtítulos -> {salida}")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
