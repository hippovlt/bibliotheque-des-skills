---
name: efface
description: Efface un objet de ta photo dans Photoshop (voiture, panneau, poubelle) par remplissage d'après le contenu, sur un calque « Retouche » au-dessus de l'original. Usage : /efface <photo.jpg>
---

# /efface

Efface un objet de ta photo dans Photoshop (voiture, panneau, poubelle) par remplissage d'après le contenu, sur un calque « Retouche » au-dessus de l'original.

Photoshop doit être installé et ouvert (2021 ou plus récent). Claude lui envoie un script Photoshop (le fichier .jsx du dossier
`scripts-photoshop`, lisible) : rien n'est envoyé ailleurs, tout se passe sur ton ordinateur.

1. Trouve la photo donnée après la commande (chemin relatif au dossier courant) et calcule son chemin absolu. Sans photo donnée, la commande travaille sur le document déjà ouvert dans Photoshop.
2. Repère où est l'objet à effacer : regarde l'image (lis-la avec ton outil de lecture d'image) et donne sa zone en POURCENTAGES de la largeur et de la hauteur (x0,y0 en haut à gauche, x1,y1 en bas à droite), avec une petite marge.
3. Écris le fichier `scripts-photoshop/parametres.txt` (il remplace le précédent), une ligne par paramètre, sans guillemets :
   fichier=<chemin ABSOLU de la photo>
   zone=x0,y0,x1,y1
   Sans photo donnée, laisse la ligne fichier= vide.
4. Demande à Photoshop d'exécuter le script de la commande, avec le chemin ABSOLU de `scripts-photoshop/efface.jsx` :
   - Windows : `powershell -NoProfile -Command "(New-Object -ComObject Photoshop.Application).DoJavaScriptFile('C:\chemin\du\kit\scripts-photoshop\efface.jsx') | Out-Null"`
   - Mac : `osascript -e 'tell application id "com.adobe.Photoshop" to do javascript file (POSIX file "/chemin/du/kit/scripts-photoshop/efface.jsx")'`
5. Lis `scripts-photoshop/journal.txt` : il contient « efface ok » quand Photoshop a fini. Dis en une ou deux phrases ce qui a été fait et quels calques ont été ajoutés. S'il est vide ou contient une erreur, vérifie que Photoshop est ouvert et relance une fois.

Les commandes du kit se suivent sur le même document : /efface, /detoure, /ciel, /soir, /cartouche, puis /formats.
