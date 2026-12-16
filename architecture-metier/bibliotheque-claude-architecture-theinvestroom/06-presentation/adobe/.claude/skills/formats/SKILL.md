---
name: formats
description: Enregistre ton PSD avec tous ses calques, puis exporte la vue en 3 formats (4:5 publication, 9:16 story, 3:2 planche) à côté de la photo. Usage : /formats <photo.jpg>
---

# /formats

Enregistre ton PSD avec tous ses calques, puis exporte la vue en 3 formats (4:5 publication, 9:16 story, 3:2 planche) à côté de la photo.

Photoshop doit être installé et ouvert (2021 ou plus récent). Claude lui envoie un script Photoshop (le fichier .jsx du dossier
`scripts-photoshop`, lisible) : rien n'est envoyé ailleurs, tout se passe sur ton ordinateur.

1. Trouve la photo donnée après la commande (chemin relatif au dossier courant) et calcule son chemin absolu. Sans photo donnée, la commande travaille sur le document déjà ouvert dans Photoshop.
2. Écris le fichier `scripts-photoshop/parametres.txt` (il remplace le précédent), une ligne par paramètre, sans guillemets :
   fichier=<chemin ABSOLU de la photo>
   Sans photo donnée, laisse la ligne fichier= vide.
3. Demande à Photoshop d'exécuter le script de la commande, avec le chemin ABSOLU de `scripts-photoshop/formats.jsx` :
   - Windows : `powershell -NoProfile -Command "(New-Object -ComObject Photoshop.Application).DoJavaScriptFile('C:\chemin\du\kit\scripts-photoshop\formats.jsx') | Out-Null"`
   - Mac : `osascript -e 'tell application id "com.adobe.Photoshop" to do javascript file (POSIX file "/chemin/du/kit/scripts-photoshop/formats.jsx")'`
4. Lis `scripts-photoshop/journal.txt` : il contient « formats ok » quand Photoshop a fini. Dis en une ou deux phrases ce qui a été fait et quels calques ont été ajoutés, avec le nombre et la liste des calques du PSD que le journal donne. S'il est vide ou contient une erreur, vérifie que Photoshop est ouvert et relance une fois.

Les commandes du kit se suivent sur le même document : /efface, /detoure, /ciel, /soir, /cartouche, puis /formats.
