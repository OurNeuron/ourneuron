"""Crée les carnets (.ipynb) à partir des fichiers .py, seule source à modifier.

python outils/creer_carnets.py             crée ou met à jour les carnets
python outils/creer_carnets.py --verifier  échoue si un carnet n'est pas à jour
"""
import json
import re
import sys
from pathlib import Path

EPISODES = Path(__file__).resolve().parent.parent / "episodes"


def convertir(source):
    cellules = []
    for i, bloc in enumerate(re.split(r"^# %%", source, flags=re.M)[1:]):
        entete, _, corps = bloc.partition("\n")
        corps = corps.strip("\n")
        texte = "[markdown]" in entete
        if texte:
            corps = re.sub(r"^# ?", "", corps, flags=re.M)
        cellule = {"cell_type": "markdown" if texte else "code", "id": f"cellule-{i}", "metadata": {},
                   "source": corps.splitlines(keepends=True)}
        if not texte:
            cellule.update(execution_count=None, outputs=[])
        cellules.append(cellule)
    noyau = {"display_name": "Python 3", "language": "python", "name": "python3"}
    carnet = {"cells": cellules, "metadata": {"kernelspec": noyau}, "nbformat": 4, "nbformat_minor": 5}
    return json.dumps(carnet, ensure_ascii=False, indent=1) + "\n"


def main():
    retard = []
    for script in sorted(EPISODES.glob("*/*.py")):
        source = script.read_text(encoding="utf-8")
        if not source.startswith("# %%"):
            continue
        carnet, attendu = script.with_suffix(".ipynb"), convertir(source)
        if "--verifier" in sys.argv:
            if not carnet.exists() or carnet.read_text(encoding="utf-8") != attendu:
                retard.append(carnet.name)
        else:
            carnet.write_text(attendu, encoding="utf-8")
            print("créé :", carnet.name)
    if retard:
        sys.exit("Carnets à recréer : " + ", ".join(retard))


if __name__ == "__main__":
    main()
