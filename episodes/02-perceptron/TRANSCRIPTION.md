# Transcription de la vidéo 02

Texte parlé du perceptron, pour lire sans le son, chercher un passage ou traduire.

## 00:01 · Le plus petit neurone

Bonjour, et bienvenue. La dernière fois, on s’est quittés avec une idée : commencer petit pour aller loin. Et le plus petit, c’est lui, le perceptron, un seul neurone artificiel. Et aujourd’hui, on l’ouvre, on regarde ce qu’il y a dedans. Et si on saute cette étape, le reste paraîtra compliqué.

## 00:26 · Ce que nous savons déjà

Avant de l’ouvrir, pensez à ce que vous faites sans réfléchir. Vous touchez le front d’un enfant, et vous savez déjà qu’il a de la fièvre. Un ballon roule sur la route, et votre pied freine déjà. Vous voyez une plante qu’on vous a appris à éviter, et vous retirez la main. Et un œuf, vous le tenez juste assez fort, mais pour un robot, c’est un vrai casse-tête.

## 00:53 · La grande question

Tout ça, vous le savez. Mais comment passer ce savoir à une machine, pour qu’elle le fasse à notre place ? C’est ce qu’on va voir, avec une simple mangue. La vidéo est un peu plus longue que la première, mais elle en vaut la peine. Le perceptron, c’est comme les fondations d’une maison. On ne les voit pas, mais sans elles, rien ne tient. Si vous le sautez, vous risquez de vous perdre plus loin, alors restez jusqu’au bout.

## 01:24 · La mangue

Vous êtes au marché. Deux mangues, de la même couleur. Laquelle vous prenez ? Vous les pressez un peu. La première cède sous le doigt, et l’autre est encore dure. Vous prenez la première. Vous avez utilisé deux indices, la couleur et le toucher. Pour les donner au neurone, on les note de zéro à cinq, comme à l’école. Pour la couleur, on note x₁ égale 4, et pour le toucher, x₂ égale 3. Ces nombres, ce sont les entrées, et x, c’est juste une étiquette : un pour la couleur, et deux pour le toucher.

## 02:05 · Les poids

La couleur était la même, c’est le toucher qui vous a aidé à choisir, alors on lui donne plus d’importance, comme une matière qui compte double à l’école. Et l’importance, on la note w. w₁ égale 1, et w₂ égale 2. Ces nombres, ce sont les poids. x, c’est ce que la mangue vous donne. w, c’est l’importance que vous lui accordez.

## 02:31 · La somme pondérée

On calcule ensemble. Pour chaque indice, le poids, fois la note. Et on a w₁ fois x₁ égale 1 fois 4, qui est égal à 4. Et w₂ fois x₂ est égal à 2 fois 3, qui donne 6. Et on additionne : 4 plus 6 égale 10. Et c’est la somme pondérée. Somme, parce qu’on additionne, et pondérée, parce que chaque note est multipliée par son poids.

## 03:04 · La barre à dépasser

Dix points, est-ce que ça suffit ? Il faut une barre à dépasser, comme au saut en hauteur. Je la place à sept, c’est le seuil. Pour savoir si on la dépasse, on enlève sept. Alors, ça donne 10 moins 7 est égal à 3. Il reste 3, c’est au-dessus de zéro, donc la barre est passée. Ce moins sept, c’est le biais. b est égal à moins 7. Il règle la hauteur de la barre.

## 03:38 · L’équation

Et tout ce que vous venez de faire tient sur une seule ligne, qui est z égale à w₁ fois x₁, plus w₂ fois x₂, plus b. Ça a l’air compliqué ? Vous connaissez déjà chaque morceau. D’abord, c’est ce que la couleur rapporte, ensuite, c’est ce que le toucher rapporte, et enfin le biais. Et z est égal à 4, plus 6, moins 7, qui est égal à 3. Et z, c’est le score. Une équation, c’est comme une recette. Vous changez des ingrédients, mais les étapes restent les mêmes, et cette recette, c’est notre modèle mathématique. Reste à répondre. Comme un interrupteur, c’est allumé ou éteint. Si z est supérieur à 0, donc oui, la mangue est mangeable, sinon non, donc la mangue n’est pas mangeable. Et c’est la fonction d’activation, et la réponse, c’est la sortie. Il y a des entrées, un calcul, une sortie. Et voilà notre perceptron.

## 04:51 · L’autre mangue et le code

Et l’autre mangue, celle qui était dure ? 4 en couleur, mais un seul au toucher. À votre avis, oui ou non ? Alors, on calcule, pour voir ce que ça va donner. z est égal à 1 fois 4, plus 2 fois 1, moins 7, qui est égal à moins 1. Et c’est en dessous de zéro, donc c’est non. En regardant seulement la couleur, on serait rentré avec une mangue dure. En Python, c’est la même équation, et le mot if veut dire si. Tous les codes sont sur GitHub, une sorte de bibliothèque en ligne pour les programmes. Cherchez OurNeuron, en un seul mot. Vous y trouverez aussi celui des animations. Le lien est dans la description. Pour l’instant, gardez juste nos trois nombres en tête. Un, deux, et moins sept.

## 05:50 · Je lâche les commandes

Jusqu’ici, c’est moi qui ai choisi les poids, donc la machine n’a encore rien appris. Mais maintenant, je lâche les commandes, et elle va les trouver toute seule. Et c’est ici que beaucoup décrochent, juste avant le plus beau. Restez encore un peu.

## 06:09 · Le cahier d’exercices

Imaginez un cahier avec six exercices. Sur chaque page, les notes d’une mangue. Et sous un rabat, la bonne réponse. Et ce sont nos données d’entraînement. Au départ, les poids et le biais sont à zéro. Première mangue, 5 et 4. Et z est égal à 0 fois 5, plus 0 fois 4, plus 0, qui donne 0. Zéro ne dépasse pas zéro, donc il dit non. On soulève le rabat. C’était oui. Alors, qu’est-ce qu’on change ?

## 06:50 · L’erreur corrige les poids

Pas la mangue, on change les réglages du neurone. D’abord, on calcule l’erreur. Oui vaut un, non vaut zéro. Alors, l’erreur, c’est égal à attendu moins réponse : erreur égale 1 moins 0, qui donne 1. Un, ça veut dire : monte. Ensuite, on corrige. On prend l’ancien poids, et on ajoute l’erreur, fois la note. Et nouveau w est égal à ancien w, plus erreur fois x. w₁ égale 0, plus 1 fois 5, égale 5. w₂ égale 0, plus 1 fois 4, égale 4. Et pour le biais, on ajoute juste l’erreur. b est égal à 0 plus 1, qui donne 1. Mangue suivante, toute verte et toute dure. Il dit oui, et c’était non. L’erreur vaut moins un. Donc, cette fois, il redescend. C’est comme le sel en cuisine. Il en manque, vous en ajoutez. Il y en a trop, vous en mettez moins la fois d’après. Et quand c’est bon, vous ne touchez à rien.

## 08:09 · Quatre tours

Il refait tout le cahier. Premier tour, quatre erreurs. Deuxième tour, encore quatre. Troisième, trois. Et au quatrième tour, aucune. Et voici ce qu’il a trouvé : w₁ égale 1, w₂ égale 1, b égale moins 5. Et ce n’est pas ma règle, c’est la sienne, et pour nos deux mangues du marché, elle donne les mêmes réponses. Et voilà comment on passe notre savoir à une machine, et pas avec de longues explications, mais avec des exemples corrigés.

## 08:48 · La limite

Mais il y a une limite. Prenez trois mangues de la même couleur, une dure, une à point, une trop molle. Vous voulez seulement celle du milieu. Donc non, oui, non. Essayez de séparer le oui des deux non, avec un seul trait droit. Où que vous le placiez, il restera toujours un non du côté du oui. Un perceptron tout seul ne sait tracer qu’une ligne droite, alors on travaille en équipe. Le premier neurone dit si elle est assez mûre, le deuxième dit si elle est trop molle, et le troisième décide. Assez mûre, oui. Trop molle, non. Alors, on la prend. C’est ça, un réseau de neurones.

## 09:39 · Ce qu’on garde

Avant de refermer notre neurone, qu’est-ce qu’on garde ? Les entrées, ce sont les indices, les poids, c’est leur importance, le biais, c’est la hauteur de la barre. Et tout se rejoint dans cette ligne. S’il ne fallait en garder qu’une, gardez celle-ci : z est égal à w₁ fois x₁, plus w₂ fois x₂, plus b. Et la sortie, c’est oui ou non. Et pour apprendre, il se sert d’une seule chose : l’erreur. C’est elle qui ouvre la suite. Et quand un neurone ne suffit pas, on en relie plusieurs, comme nos trois neurones.

## 10:23 · Pourquoi le deep learning

Revenons une dernière fois au marché. Pour rester simple, on a regardé deux indices, mais une mangue en donne bien plus : son parfum, ses taches, sa taille, les jours passés depuis la cueillette. Chaque indice devient un x de plus. L’équation s’allonge, mais la recette ne change pas. Et tous ces indices ne pèsent pas pareil. Pensez à une famille qui prépare un grand repas. Chacun donne son avis, mais pour le sel, on écoute surtout la personne qui cuisine. Toutes les voix comptent, certaines comptent plus. Et c’est ça, le poids. Et avant d’arriver au marché, cette mangue était une fleur sur un arbre, et elle a eu tout un chemin à faire. Le biais, c’est ce chemin de départ : tant que les indices n’apportent pas assez de points pour le couvrir, la réponse reste non. Mais regardez un vrai panier. Celle-ci se mange aujourd’hui. Celle-là, dans deux jours. Cette autre doit encore attendre. Et la dernière, c’est trop tard. Un seul neurone ne sait dire que oui ou non. Si on l’écoutait, on jetterait des mangues qu’il suffisait d’attendre. Dans la vie, les réponses sont rarement toutes blanches ou toutes noires, et une seule ligne droite suffit rarement à les séparer. On dit que ces problèmes ne sont pas linéaires. Alors, on réunit plusieurs neurones : chacun repère une petite chose, et la passe aux suivants. On les range en couches, l’une après l’autre. Les premières voient des détails simples, les suivantes les assemblent, et la dernière donne la réponse. Quand il y a beaucoup de couches, on dit que le réseau est profond. C’est de là que vient son nom, le deep learning, ou l’apprentissage profond. Tout ce qui nous attend dans les prochaines vidéos est là, et tout a commencé petit, avec trois neurones.

## 12:32 · La suite

Ces trois neurones, je les ai réglés à la main. Avec des milliers, ce serait impossible. Notre neurone sait dire que je me suis trompé, mais il ne sait pas encore dire de combien. Et dans la prochaine vidéo, on apprend à mesurer cette erreur, et juste après, à la faire descendre, pas à pas, et c’est la descente de gradient. Sans cette pièce, la suite reste floue. Alors, abonnez-vous, et à très vite.
