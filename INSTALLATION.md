# Installation

## Dans le navigateur, sans rien installer

1. Ouvre [Google Colab](https://colab.research.google.com/). Un compte Google est nécessaire.
2. Télécharge le fichier `.ipynb` de l'épisode, puis choisis **Fichier → Importer le notebook** dans Colab.
3. Clique dans chaque bloc de code et appuie sur `Maj + Entrée`.

## Sur ton ordinateur

Installe Python 3.12 depuis [python.org](https://www.python.org/downloads/). Sous Windows, coche **Add Python to PATH**. Sur la page du dépôt, choisis ensuite **Code → Download ZIP**, décompresse le dossier et ouvre un terminal à l'intérieur.

L'environnement virtuel `.venv` garde les bibliothèques du cours à part du reste de l'ordinateur.

**Linux et macOS**

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
```

**Windows (PowerShell)**

```powershell
py -m venv .venv
.venv\Scripts\python -m pip install -r requirements.txt
```

Sous Windows, remplace ensuite `python` par `.venv\Scripts\python` dans les commandes du cours.

## Si ça ne marche pas

- `No module named numpy` : les bibliothèques ne sont pas installées dans cet environnement. Relance la dernière commande.
- `python` introuvable : essaie `python3` sous Linux et macOS, ou `py` sous Windows.
- `No such file or directory` : le terminal n'est pas ouvert dans le dossier `ourneuron`.
