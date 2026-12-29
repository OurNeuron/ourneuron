# %% [markdown]
# # 02 : le perceptron trouve ses poids tout seul
#
# On ne lui donne plus les poids. On lui donne des exemples corrigés :
# (couleur, mollesse, bonne réponse). Ils sont inventés pour la leçon.

# %%
mangues = [
    (5, 4, 1),
    (1, 1, 0),
    (4, 3, 1),
    (1, 2, 0),
    (2, 4, 1),   # encore verte, mais mûre
    (4, 1, 0),   # bien colorée, mais dure
]

w1, w2, b = 0, 0, 0     # on part de zéro
pas = 1                 # taux d'apprentissage : la taille de chaque correction

# %% [markdown]
# Pour chaque mangue, il répond, puis on compare avec la bonne réponse :
#
# - erreur = attendu - réponse ;
# - nouveau poids = ancien poids + erreur × note.
#
# Un « tour », c'est tout le cahier d'exemples. On s'arrête après un tour sans erreur.

# %%
for tour in range(1, 21):
    erreurs = 0
    for x1, x2, attendu in mangues:
        somme = w1 * x1 + w2 * x2 + b
        reponse = 1 if somme > 0 else 0
        erreur = attendu - reponse
        if erreur != 0:
            erreurs += 1
            w1 = w1 + pas * erreur * x1
            w2 = w2 + pas * erreur * x2
            b = b + pas * erreur
    print("tour", tour, "| erreurs", erreurs, "| w1", w1, "w2", w2, "b", b)
    if erreurs == 0:
        break

# %% [markdown]
# A-t-il seulement retenu les six exemples ? On essaie deux mangues qu'il n'a jamais vues.

# %%
print("Mangues jamais vues :")
for x1, x2 in [(3, 4), (2, 1)]:
    print((x1, x2), "mûre" if w1 * x1 + w2 * x2 + b > 0 else "pas mûre")
