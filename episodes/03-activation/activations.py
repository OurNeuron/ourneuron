# %% [markdown]
# # Les fonctions d'activation : apprendre à dire « presque »
#
# Un neurone calcule un score z. La fonction d'activation transforme ce score en réponse.
# Python seul suffit : `exp` et `tanh` sont déjà dedans.

# %%
from math import exp, tanh


def seuil(z):                     # l'interrupteur de l'épisode 02 : oui ou non
    return 1 if z > 0 else 0


def sigmoide(z):                  # le soleil : de 0 à 1
    return 1 / (1 + exp(-z))


def relu(z):                      # la graine : 0 sous la terre, puis elle pousse
    return max(0, z)


def softmax(scores):              # la rivière : des parts dont le total fait 100 %
    parts = [exp(s) for s in scores]
    return [p / sum(parts) for p in parts]


# %% [markdown]
# La quatrième, `tanh` (l'arbre dans le vent, de -1 à 1), vient directement de Python.
#
# ## 1. Trois mangues
#
# Les réglages sont ceux de l'épisode 02 : z = 1 × couleur + 2 × toucher - 7.
# L'interrupteur donne 0 à « presque » et à « toute dure ». La sigmoïde les sépare.

# %%
mangues = [("souple", 4, 3, 1), ("presque", 4, 1, 0), ("toute dure", 1, 1, 0)]   # nom, couleur, toucher, réponse attendue

print("mangue       z  seuil  sigmoïde   tanh  ReLU")
for nom, couleur, toucher, attendu in mangues:
    z = 1 * couleur + 2 * toucher - 7
    print(f"{nom:10} {z:3} {seuil(z):6} {sigmoide(z):9.2f} {tanh(z):6.2f} {relu(z):5}")

# %% [markdown]
# ## 2. Pourquoi on en a besoin
#
# Trois mangues : dure (1), à point (3), trop molle (5). On veut le meilleur score au milieu.
# Sans activation, le score suit une ligne droite. Avec ReLU, un deuxième neurone se réveille
# après 3 et fait redescendre le score. Ces nombres sont choisis à la main.

# %%
for toucher in (1, 3, 5):
    sans = toucher
    avec = relu(toucher) - 2 * relu(toucher - 3)
    print("toucher", toucher, "| sans activation", sans, "| avec ReLU", avec)

# %% [markdown]
# ## 3. Softmax : quatre réponses se partagent 100 %
#
# Quand la mangue sera-t-elle prête ? Les quatre scores sont inventés pour l'exemple.

# %%
reponses = ["aujourd'hui", "dans 2 jours", "plus tard", "trop tard"]
for nom, part in zip(reponses, softmax([1, 3, 0, -1])):
    print(f"{nom:13} {part:4.0%}")

# %% [markdown]
# ## 4. De combien le neurone se trompe-t-il ?
#
# - écart = réponse attendue - réponse donnée ;
# - carré = écart × écart ;
# - perte = moyenne des carrés. Plus elle est petite, mieux le neurone travaille.

# %%
carres = []
print("mangue      écart   carré")
for nom, couleur, toucher, attendu in mangues:
    ecart = attendu - sigmoide(1 * couleur + 2 * toucher - 7)
    carres.append(ecart ** 2)
    print(f"{nom:10} {ecart:6.2f} {ecart ** 2:7.4f}")
print(f"perte : {sum(carres) / len(carres):.3f}")
