# %% [markdown]
# # 03 : la mangue trop molle
#
# On ajoute une septième mangue, trop molle, qu'on ne veut pas manger.
# Un seul neurone bloque. Trois neurones y arrivent.

# %%
mangues = [(5, 4, 1), (1, 1, 0), (4, 3, 1), (1, 2, 0),
           (2, 4, 1), (4, 1, 0), (4, 5, 0)]   # la dernière est trop molle


def neurone(x1, x2, w1, w2, b):
    return 1 if w1 * x1 + w2 * x2 + b > 0 else 0


# %% [markdown]
# ## Un seul neurone, mille tours d'entraînement
#
# Un neurone sépare les oui et les non avec une ligne droite.
# Ici, aucune ligne droite ne convient : il se trompe encore au dernier tour.

# %%
w1, w2, b = 0, 0, 0
for tour in range(1000):
    erreurs = 0
    for x1, x2, attendu in mangues:
        erreur = attendu - neurone(x1, x2, w1, w2, b)
        if erreur != 0:
            erreurs += 1
            w1, w2, b = w1 + erreur * x1, w2 + erreur * x2, b + erreur
print("Un neurone, tour 1000 | erreurs :", erreurs)

# %% [markdown]
# ## Trois neurones
#
# Les deux premiers regardent la mangue. Le troisième lit leurs réponses et décide.
# Leurs nombres sont choisis à la main : ils ne sont pas appris.

# %%
fautes = 0
for x1, x2, attendu in mangues:
    assez_mure = neurone(x1, x2, 1, 1, -5)     # trouvé dans 02_apprentissage.py
    trop_molle = neurone(x1, x2, 0, 1, -4)     # oui si la mollesse vaut 5
    a_manger = neurone(assez_mure, trop_molle, 1, -1, 0)
    fautes += a_manger != attendu
print("Trois neurones | erreurs :", fautes)
