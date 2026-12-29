# %% [markdown]
# # 01 : un perceptron décide si une mangue est mûre
#
# Un perceptron est un petit calcul qui répond oui ou non.
# Il reçoit deux notes sur 5 :
#
# - couleur : 0 = verte, 5 = bien colorée ;
# - mollesse (le toucher) : 0 = dure, 5 = très molle.
#
# Les notes sont inventées pour la leçon.

# %%
poids_couleur = 1     # w1 : importance de la couleur
poids_mollesse = 2    # w2 : importance du toucher, deux fois plus
biais = -7            # b : règle la hauteur de la barre à dépasser

# %% [markdown]
# On multiplie chaque note par son poids, on additionne, puis on ajoute le biais.
# Si le résultat dépasse zéro, la réponse est oui.


# %%
def perceptron(couleur, mollesse):
    somme = poids_couleur * couleur + poids_mollesse * mollesse + biais
    if somme > 0:
        reponse = 1   # oui, elle est mûre
    else:
        reponse = 0   # non, pas encore
    return somme, reponse


# %% [markdown]
# Les deux mangues du marché ont la même couleur. Seul le toucher change.

# %%
for couleur, mollesse in [(4, 3), (4, 1)]:
    somme, reponse = perceptron(couleur, mollesse)
    print("couleur", couleur, "| mollesse", mollesse,
          "| somme", somme, "|", "mûre" if reponse else "pas mûre")
