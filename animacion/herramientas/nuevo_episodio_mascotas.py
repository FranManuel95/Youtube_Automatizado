"""Crea el esqueleto de un episodio nuevo con mascotas.

Uso: python nuevo_episodio_mascotas.py short-04 tema-corto "Título del episodio"
Crea episodios/short-04-tema-corto/{frases.json, guion.md} y animacion/public/short-04/{frases/, episodio.json}.
No sobrescribe nada que ya exista.
"""

import json
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[2]


def escribir(ruta: Path, texto: str) -> None:
    if ruta.exists():
        print("ya existe, no lo toco:", ruta)
        return
    ruta.write_text(texto)
    print("creado:", ruta)


def main() -> None:
    ep, slug, titulo = sys.argv[1], sys.argv[2], sys.argv[3]
    dep = RAIZ / "episodios" / f"{ep}-{slug}"
    pub = RAIZ / "animacion" / "public" / ep
    dep.mkdir(parents=True, exist_ok=True)
    (pub / "frases").mkdir(parents=True, exist_ok=True)
    escribir(dep / "frases.json", json.dumps([
        [0.2, "chispa", "Gancho: ¿Y si…?"],
        [0.06, "bit", "Bip. Dato que lo hace imposible."],
        [0.15, "topo", "Ejem… Pues ya pasó."],
    ], ensure_ascii=False, indent=1) + "\n")
    escribir(dep / "guion.md", f"""# {ep} · «{titulo}»

Formato: diálogo cómico Chispa (quiere contarlo todo) · Topo (sabelotodo que mete la pata) · Bit (verificador, «bip»).
Texto en `frases.json` (`[pausa_s, personaje, frase]`; pausa negativa = interrupción).

## Estructura
| # | Fase | Frases |
|---|---|---|
| 1 | Gancho (≤ 6 s) | |
| 2 | Contexto / causa | |
| 3 | Clímax | |
| 4 | Giro / pelea (Topo mete la pata, Bit corrige) | |
| 5 | Consecuencia | |
| 6 | Bucle (la última frase enlaza con la primera) | |

## Tabla de verificación (fact-check-datos)
| Dato | Estado | Fuente |
|---|---|---|
""")
    escribir(pub / "episodio.json", json.dumps({
        "titulo": titulo,
        "voz": f"{ep}/voz.wav",
        "reparto": {"chispa": {"x": 220}, "topo": {"x": 540}, "bit": {"x": 860, "espejo": True}},
        "golpe_cada_turno": 0.6,
        "golpes": [{"t": "1+30", "fuerza": 1}],
        "noche": [],
        "cola": 19,
        "sonido": {"bips": ["2"]},
        "acciones": {
            "chispa": [{"t": "1+15", "accion": "presenta"}, {"t": "2", "accion": "reposo", "mira": [1, 0]}],
            "topo": [{"t": "3", "accion": "levanta"}],
            "bit": [{"t": "2", "accion": "levanta"}, {"t": "3", "accion": "reposo", "mira": [1, 0]}],
        },
        "elementos": [
            {"tipo": "rotulo", "desde": "1", "texto": "GANCHO", "y": 330, "size": 110},
            {"tipo": "sello", "desde": "2+20", "texto": "¡IMPOSIBLE!", "y": 600},
        ],
    }, ensure_ascii=False, indent=1) + "\n")


if __name__ == "__main__":
    main()
