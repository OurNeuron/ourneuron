"""Vérifie les résultats annoncés. Lancer : python -m unittest discover tests"""
import json
import os
import subprocess
import sys
import unittest
from pathlib import Path

RACINE = Path(__file__).resolve().parent.parent
sys.path.append(str(RACINE / "episodes/01-introduction"))

import introduction  # noqa: E402


class Episode01(unittest.TestCase):
    def test_pixels(self):
        changes, total = introduction.experience_1()
        self.assertEqual(total, 81)
        self.assertEqual(changes, int((introduction.MAIN > 0).sum()))

    def test_memoire_et_neurone(self):
        self.assertEqual(introduction.experience_2(), (0, 39))

    def test_erreur_comme_dans_la_video(self):
        self.assertEqual(round(introduction.erreurs[0], 4), 0.2945)
        self.assertEqual(round(introduction.erreurs[1500], 4), 0.0015)

    def test_un_seul_nombre_change(self):
        self.assertEqual(introduction.experience_4(introduction.reseau), (4, 2))

    def test_dix_sept_parametres(self):
        self.assertEqual(sum(p.size for p in introduction.reseau), 17)


class Episode02(unittest.TestCase):
    """Chaque script est lancé tel quel ; la vidéo cite ces résultats."""

    def lancer(self, nom):
        script = RACINE / "episodes/02-perceptron" / nom
        env = {**os.environ, "PYTHONIOENCODING": "utf-8"}
        r = subprocess.run([sys.executable, "-B", str(script)], check=True, capture_output=True, encoding="utf-8", env=env, timeout=60)
        return r.stdout.splitlines()

    def test_decision(self):
        self.assertEqual(self.lancer("01_decision.py"), [
            "couleur 4 | mollesse 3 | somme 3 | mûre", "couleur 4 | mollesse 1 | somme -1 | pas mûre"])

    def test_apprentissage(self):
        lignes = self.lancer("02_apprentissage.py")
        self.assertEqual([li.split(" | ")[1] for li in lignes[:4]], ["erreurs 4", "erreurs 4", "erreurs 3", "erreurs 0"])
        self.assertTrue(lignes[3].endswith("w1 1 w2 1 b -5"))
        self.assertEqual(lignes[4:], ["Mangues jamais vues :", "(3, 4) mûre", "(2, 1) pas mûre"])

    def test_trois_neurones(self):
        self.assertEqual(self.lancer("03_trois_neurones.py"), ["Un neurone, tour 1000 | erreurs : 4", "Trois neurones | erreurs : 0"])

    def test_nombres_des_animations(self):
        texte = (RACINE / "episodes/02-perceptron/animations/donnees.js").read_text(encoding="utf-8")
        donnees = json.loads(texte.removeprefix("window.D=").rstrip().rstrip(";"))
        self.assertEqual([t["erreurs"] for t in donnees["tours"]], [4, 4, 3, 0])
        self.assertEqual(donnees["tours"][-1]["pas"][-1]["w"], [1, 1, -5])


class Fichiers(unittest.TestCase):
    def test_solutions(self):
        for script in sorted((RACINE / "episodes").glob("*/solutions.py")):
            with self.subTest(script=script.parent.name):
                subprocess.run([sys.executable, "-B", str(script)], check=True, capture_output=True, timeout=60)

    def test_carnets_a_jour(self):
        subprocess.run([sys.executable, str(RACINE / "outils/creer_carnets.py"), "--verifier"], check=True, timeout=60)


if __name__ == "__main__":
    unittest.main()
