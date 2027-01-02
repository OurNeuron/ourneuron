# Fiche 01 : quatre fonctions, quatre images

**L'idée :** le neurone calcule un score z. La fonction d'activation transforme ce score en réponse.

| Fonction | Image | Calcul | Réponse |
|---|---|---|---|
| Sigmoïde | le lever du soleil | 1 ÷ (1 + e⁻ᶻ) | entre 0 et 1 |
| Tanh | l'arbre dans le vent | tanh(z) | entre −1 et 1 |
| ReLU | la graine | le plus grand entre 0 et z | 0, puis sans limite |
| Softmax | la rivière qui se partage | eᶻ ÷ somme de tous les eᶻ | des parts, total 100 % |

La lettre **e** est un nombre fixe, environ 2,718. **Tanh** veut dire tangente hyperbolique. **ReLU** vient de l'anglais *Rectified Linear Unit* : ici, « on coupe tout ce qui est sous zéro ».

## L'exemple

La mangue presque prête a un score de −1.

- interrupteur : 0, comme une mangue toute dure
- sigmoïde : 0,27
- tanh : −0,76
- ReLU : 0

## Laquelle choisir ?

Ce sont des habitudes, pas des règles fixes, et d'autres fonctions existent.

- **ReLU** souvent au milieu du réseau : elle est simple et rapide.
- **Sigmoïde** souvent à la sortie, pour un oui ou un non.
- **Softmax** souvent à la sortie, pour choisir entre plusieurs réponses.
- **Tanh** quand la réponse doit aller du négatif au positif.

## À toi

Que répondent la sigmoïde et ReLU quand le score vaut 0 ?

<details><summary>Solution</summary>

Sigmoïde : e⁰ = 1, donc 1 ÷ (1 + 1) = **0,5**. ReLU : **0**.

</details>

Le code : [activations.py](../activations.py)
