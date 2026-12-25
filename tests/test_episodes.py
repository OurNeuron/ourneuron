"""Vérifie les résultats annoncés. Lancer : python -m unittest discover tests"""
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


class Fichiers(unittest.TestCase):
    def test_solutions(self):
        for script in sorted((RACINE / "episodes").glob("*/solutions.py")):
            with self.subTest(script=script.parent.name):
                subprocess.run([sys.executable, "-B", str(script)], check=True, capture_output=True, timeout=60)

    def test_carnets_a_jour(self):
        subprocess.run([sys.executable, str(RACINE / "outils/creer_carnets.py"), "--verifier"], check=True, timeout=60)


if __name__ == "__main__":
    unittest.main()
