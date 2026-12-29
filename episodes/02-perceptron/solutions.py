"""Solutions de l'épisode 02. Lancer : python episodes/02-perceptron/solutions.py"""
MANGUES = [(5, 4, 1), (1, 1, 0), (4, 3, 1), (1, 2, 0), (2, 4, 1), (4, 1, 0)]
TROP_MOLLE = (4, 5, 0)


def repond(x1, x2, w1, w2, b):
    return 1 if w1 * x1 + w2 * x2 + b > 0 else 0


def apprendre(mangues, tours=100):
    """Même règle que 02_apprentissage.py. Renvoie les nombres trouvés et le nombre de tours."""
    w1, w2, b = 0, 0, 0
    for tour in range(1, tours + 1):
        erreurs = 0
        for x1, x2, attendu in mangues:
            erreur = attendu - repond(x1, x2, w1, w2, b)
            erreurs += erreur != 0
            w1, w2, b = w1 + erreur * x1, w2 + erreur * x2, b + erreur
        if erreurs == 0:
            break
    return (w1, w2, b), tour, erreurs


def moins_de_fautes(mangues, limite=8):
    """Essaie tous les réglages entiers de -limite à limite et garde le meilleur score."""
    valeurs = range(-limite, limite + 1)
    return min(sum(repond(x1, x2, w1, w2, b) != r for x1, x2, r in mangues)
               for w1 in valeurs for w2 in valeurs for b in valeurs)


if __name__ == "__main__":
    print("--- Exercice 1 : couleur 3, mollesse 2")
    print("1 × 3 + 2 × 2 - 7 =", 3 + 4 - 7, "; zéro ne dépasse pas zéro :", "oui" if repond(3, 2, 1, 2, -7) else "non")

    print("\n--- Exercice 2 : le cahier lu à l'envers")
    for nom, cahier in (("à l'endroit", MANGUES), ("à l'envers", MANGUES[::-1])):
        nombres, tour, erreurs = apprendre(cahier)
        print(nom, "| w1, w2, b =", nombres, "| tours :", tour, "| erreurs :", erreurs)

    print("\n--- Défi : le meilleur neurone seul")
    print("sans la mangue trop molle, fautes au minimum :", moins_de_fautes(MANGUES))
    print("avec la mangue trop molle, fautes au minimum :", moins_de_fautes(MANGUES + [TROP_MOLLE]))
