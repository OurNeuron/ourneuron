# %% [markdown]
# # Épisode 01 : introduction
#
# Quatre petites expériences pour refaire chez soi ce que dit la vidéo :
#
# 1. Une image n'est faite que de nombres.
# 2. Apprendre, ce n'est pas mémoriser.
# 3. Un réseau apprend en réduisant son erreur.
# 4. Ce qu'il a appris se trouve en partie dans ses nombres.

# %%
import numpy as np

# %% [markdown]
# ## Expérience 1 : une image n'est faite que de nombres
#
# « Ce téléphone ne reçoit que des pixels. » Un pixel est un point de l'image.
# Ici, chaque pixel est un nombre : 0 pour noir, 9 pour très clair.
# Cette petite main est un dessin simplifié, écrit directement dans le code.

# %%
MAIN = np.array([
    [0, 0, 7, 0, 8, 0, 7, 0, 0],
    [0, 0, 7, 0, 8, 0, 7, 0, 6],
    [0, 0, 7, 0, 8, 0, 7, 0, 6],
    [0, 0, 7, 7, 8, 7, 7, 7, 6],
    [6, 0, 7, 8, 8, 8, 8, 7, 6],
    [6, 6, 7, 8, 9, 9, 8, 7, 0],
    [0, 6, 7, 8, 9, 9, 8, 7, 0],
    [0, 0, 6, 7, 8, 8, 7, 0, 0],
    [0, 0, 0, 7, 7, 7, 7, 0, 0],
])


def dessiner(image):
    """Transforme les nombres en dessin : plus le nombre est grand, plus c'est plein."""
    return "\n".join("".join(" ░▒▓█"[min(4, (n + 1) // 2)] * 2 for n in ligne) for ligne in image)


def experience_1():
    """Baisse la lumière ; renvoie le nombre de pixels qui changent, et le total."""
    sombre = MAIN // 2
    return int((sombre != MAIN).sum()), MAIN.size


print("Ce que nous voyons :")
print(dessiner(MAIN))
print("Ce que la machine reçoit :")
print(MAIN)
changes, total = experience_1()
print(f"Expérience 1 : avec moins de lumière, {changes} pixels sur {total} changent, mais c'est la même main")

# %% [markdown]
# ## Expérience 2 : apprendre ou mémoriser ?
#
# Deux groupes de points sont dessinés sur une feuille. On compare :
#
# - **la mémoire** retient chaque point et son groupe, comme une liste ;
# - **le neurone** règle trois nombres pour séparer les deux groupes.
#
# On efface ensuite les points du neurone, puis on montre 40 points nouveaux.

# %%
def tirer_points(hasard, nombre):
    """Crée deux groupes de points ; renvoie les points et leur groupe (-1 ou 1)."""
    groupe_a = hasard.normal((-0.45, -0.35), 0.2, (nombre, 2))
    groupe_b = hasard.normal((0.42, 0.40), 0.2, (nombre, 2))
    return np.concatenate([groupe_a, groupe_b]), np.array([-1] * nombre + [1] * nombre)


def apprendre(points, groupes, hasard):
    """Corrige les poids et le biais jusqu'à bien séparer les points."""
    poids, biais = np.array([0.9, -1.0]), 0.25
    for _ in range(200):
        mal_classes = [i for i in hasard.permutation(len(points))
                       if groupes[i] * (points[i] @ poids + biais) <= 0.04]
        if not mal_classes:
            break
        i = mal_classes[0]
        poids = poids + 0.22 * groupes[i] * points[i]
        biais = biais + 0.11 * groupes[i]
    return poids, biais


def experience_2():
    """Renvoie les bonnes réponses, sur 40 points nouveaux, de la mémoire et du neurone."""
    hasard = np.random.default_rng(3)  # 3 : même tirage à chaque lancement
    points, groupes = tirer_points(hasard, 11)
    memoire = {tuple(point): groupe for point, groupe in zip(points, groupes)}
    poids, biais = apprendre(points, groupes, hasard)
    del points, groupes  # le neurone n'a plus que ses poids et son biais

    nouveaux, vrais_groupes = tirer_points(hasard, 20)
    nouveaux = np.clip(nouveaux, -0.95, 0.95)
    # 0 veut dire « je ne connais pas ce point »
    de_memoire = np.array([memoire.get(tuple(point), 0) for point in nouveaux])
    du_neurone = np.where(nouveaux @ poids + biais > 0, 1, -1)
    return int((de_memoire == vrais_groupes).sum()), int((du_neurone == vrais_groupes).sum())


par_coeur, appris = experience_2()
print(f"Expérience 2 : la mémoire trouve {par_coeur} point nouveau sur 40, le neurone {appris}")

# %% [markdown]
# ## Expérience 3 : un réseau apprend en réduisant son erreur
#
# C'est le petit réseau animé dans la vidéo. Il contient 17 nombres, appelés
# paramètres, tirés au hasard au départ. Il apprend cette règle : répondre 1 si
# les deux entrées sont différentes, sinon 0.

# %%
ENTREES = np.array([[0, 0], [0, 1], [1, 0], [1, 1]], float)
ATTENDU = np.array([[0], [1], [1], [0]], float)


def calculer(poids1, biais1, poids2, biais2):
    """Fait passer les entrées dans le réseau ; renvoie la couche cachée et la sortie."""
    cachee = np.tanh(ENTREES @ poids1 + biais1)
    sortie = 1 / (1 + np.exp(-(cachee @ poids2 + biais2)))
    return cachee, sortie


def entrainer_reseau():
    """Ajuste 1501 fois des nombres tirés au hasard ; renvoie le réseau et ses erreurs."""
    erreurs = []
    hasard = np.random.default_rng(4)
    poids1, biais1 = hasard.normal(0, 1, (2, 4)), np.zeros(4)
    poids2, biais2 = hasard.normal(0, 1, (4, 1)), np.zeros(1)
    for _ in range(1501):
        cachee, sortie = calculer(poids1, biais1, poids2, biais2)
        erreurs.append(float(((sortie - ATTENDU) ** 2).mean()))
        # Dans quel sens bouger chaque nombre ? (expliqué dans un prochain épisode)
        d_sortie = 2 * (sortie - ATTENDU) * sortie * (1 - sortie) / 4
        d_cachee = d_sortie @ poids2.T * (1 - cachee ** 2)
        poids2 -= 0.35 * cachee.T @ d_sortie
        biais2 -= 0.35 * d_sortie.sum(0)
        poids1 -= 0.35 * ENTREES.T @ d_cachee
        biais1 -= 0.35 * d_cachee.sum(0)
    return (poids1, biais1, poids2, biais2), erreurs


def bonnes_reponses(reseau):
    """Compte les bonnes réponses, sur 4."""
    _, sortie = calculer(*reseau)
    return int(((sortie > 0.5) == (ATTENDU > 0.5)).sum())


reseau, erreurs = entrainer_reseau()
print("Expérience 3 : l'erreur diminue")
for tour in (0, 300, 600, 1500):
    print(f"  tour {tour:4} : {erreurs[tour]:.4f}")

# %% [markdown]
# ## Expérience 4 : on change un seul nombre
#
# Le code reste le même et aucune donnée ne change. On inverse seulement le
# signe d'un des 17 paramètres.

# %%
def experience_4(reseau):
    """Renvoie les bonnes réponses avant, puis après le changement d'un nombre."""
    poids1, biais1, poids2, biais2 = reseau
    plus_fort = int(np.abs(poids2[:, 0]).argmax())
    modifie = poids2.copy()
    modifie[plus_fort, 0] = -modifie[plus_fort, 0]
    return bonnes_reponses(reseau), bonnes_reponses((poids1, biais1, modifie, biais2))


avant, apres = experience_4(reseau)
print(f"Expérience 4 : {avant} bonnes réponses sur 4, puis {apres} après un seul changement")
