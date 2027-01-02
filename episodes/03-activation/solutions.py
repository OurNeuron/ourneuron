"""Solutions de l'épisode 03. Lancer : python episodes/03-activation/solutions.py"""
from math import exp


def sigmoide(z):
    return 1 / (1 + exp(-z))


def softmax_simple(scores):
    parts = [exp(s) for s in scores]
    return [p / sum(parts) for p in parts]


def softmax_solide(scores):
    """Retirer le plus grand score ne change pas les parts, mais garde des nombres raisonnables."""
    haut = max(scores)
    return softmax_simple([s - haut for s in scores])


if __name__ == "__main__":
    print("--- Exercice 1 : couleur 3, toucher 2")
    z = 1 * 3 + 2 * 2 - 7
    print("z =", z, "; sigmoïde =", sigmoide(z), ": juste entre non et oui")

    print("\n--- Exercice 2 : deux neurones à la suite, sans activation")
    for x in (1, 3, 5):
        premier = 3 * x + 1
        second = 2 * premier - 5
        print("x =", x, "| deux neurones :", second, "| un seul, 6x - 3 :", 6 * x - 3)

    print("\n--- Défi : softmax avec de grands scores")
    try:
        softmax_simple([1000, 1001])
    except OverflowError:
        print("version simple : le nombre est trop grand pour Python")
    print("version solide :", [round(p, 2) for p in softmax_solide([1000, 1001])])
    memes = all(abs(a - b) < 1e-12 for a, b in zip(softmax_simple([1, 3, 0, -1]), softmax_solide([1, 3, 0, -1])))
    print("mêmes parts sur l'exemple de la vidéo :", "oui" if memes else "non")
