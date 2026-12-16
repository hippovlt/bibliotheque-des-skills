---
name: cartouche
description: Ajoute le titre, le sous-titre et le cartouche de ta planche dans Photoshop, en calques de texte modifiables. Usage : /cartouche <photo.jpg>
---

# /cartouche

Ajoute le titre, le sous-titre et le cartouche de ta planche dans Photoshop, en calques de texte modifiables.

Photoshop doit être installé et ouvert (2021 ou plus récent). Claude lui envoie un script Photoshop (le fichier .jsx du dossier
`scripts-photoshop`, lisible) : rien n'est envoyé ailleurs, tout se passe sur ton ordinateur.

1. Trouve la photo donnée après la commande (chemin relatif au dossier courant) et calcule son chemin absolu. Sans photo donnée, la commande travaille sur le document déjà ouvert dans Photoshop.
2. Prends le titre et le sous-titre dans ce que l'utilisateur a écrit après la commande (par exemple /cartouche maison.jpg EXTENSION NORD-EST | Vue 01 · fin de journée : titre avant la barre, sous-titre après). Sans texte donné, n'écris pas ces lignes : le script met des valeurs par défaut.
3. Écris le fichier `scripts-photoshop/parametres.txt` (il remplace le précédent), une ligne par paramètre, sans guillemets :
   fichier=<chemin ABSOLU de la photo>
   titre=...
   sous=...
   Sans photo donnée, laisse la ligne fichier= vide.
4. Demande à Photoshop d'exécuter le script de la commande, avec le chemin ABSOLU de `scripts-photoshop/cartouche.jsx` :
   - Windows : `powershell -NoProfile -Command "(New-Object -ComObject Photoshop.Application).DoJavaScriptFile('C:\chemin\du\kit\scripts-photoshop\cartouche.jsx') | Out-Null"`
   - Mac : `osascript -e 'tell application id "com.adobe.Photoshop" to do javascript file (POSIX file "/chemin/du/kit/scripts-photoshop/cartouche.jsx")'`
5. Lis `scripts-photoshop/journal.txt` : il contient « cartouche ok » quand Photoshop a fini. Dis en une ou deux phrases ce qui a été fait et quels calques ont été ajoutés. S'il est vide ou contient une erreur, vérifie que Photoshop est ouvert et relance une fois.

Les commandes du kit se suivent sur le même document : /efface, /detoure, /ciel, /soir, /cartouche, puis /formats.
