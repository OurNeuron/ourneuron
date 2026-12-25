"""Solutions de l'épisode 01. Lancer : python episodes/01-introduction/solutions.py"""
import numpy as np

import introduction as ep

print("\n--- Exercice 1 : déplacer la main d'un pixel vers la droite")
decalee = np.zeros_like(ep.MAIN)
decalee[:, 1:] = ep.MAIN[:, :-1]
print(ep.dessiner(decalee))
print(int((decalee != ep.MAIN).sum()), "pixels sur", ep.MAIN.size, "ont changé")

print("\n--- Exercice 2 : plusieurs tirages au hasard")
for graine in range(5):
    hasard = np.random.default_rng(graine)
    points, groupes = ep.tirer_points(hasard, 11)
    poids, biais = ep.apprendre(points, groupes, hasard)
    nouveaux, vrais = ep.tirer_points(hasard, 20)
    justes = int((np.where(nouveaux @ poids + biais > 0, 1, -1) == vrais).sum())
    print(f"tirage {graine} : {justes} sur 40")

print("\n--- Défi : changer chaque poids de sortie, un par un")
poids1, biais1, poids2, biais2 = ep.reseau
for i in range(4):
    essai = poids2.copy()
    essai[i, 0] = -essai[i, 0]
    print(f"poids {i} : {ep.bonnes_reponses((poids1, biais1, essai, biais2))} sur 4")
