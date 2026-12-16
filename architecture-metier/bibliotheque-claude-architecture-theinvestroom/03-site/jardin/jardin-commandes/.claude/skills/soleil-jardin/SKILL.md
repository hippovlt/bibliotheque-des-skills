---
name: soleil-jardin
description: La carte des heures de soleil direct sur chaque mètre carré du jardin, le 21 mars, le 21 juin et le 21 décembre, avec les ombres de la maison et des voisins.
argument-hint: "[adresse ou référence cadastrale]"
disable-model-invocation: true
---

Terrain : $ARGUMENTS (une adresse, ou une référence cadastrale de 14 caractères comme 91661000AI0170).

Commence toujours comme ça :
1. Si `permis/site.json` n'existe pas, lance `python outils/donnees_permis.py "<adresse>"` (ou `python outils/donnees_permis.py --parcelle <référence>`). Il télécharge une seule fois les données publiques de l'IGN dans `permis/` : la parcelle du cadastre en mètres (x vers l'est, y vers le nord), ses côtés, les voisins, les bâtiments BD TOPO avec leur hauteur (`sur_parcelle` vrai pour ceux du terrain), les routes, une grille d'altitudes RGE ALTI (`alti.json`) et des fonds Plan IGN et photo aérienne (`fonds.json`). S'il existe, réutilise-le.
2. Lis `permis/site.json` : vérifie que la parcelle trouvée est bien celle demandée (commune, section, numéro, contenance), sinon arrête-toi et dis-le. Repère la maison (le bâtiment résidentiel du terrain) et les annexes. Le jardin, c'est la parcelle moins les bâtiments.
3. Lis `projet.txt` : ce que le propriétaire veut mettre dans son jardin. S'il manque, arrête-toi et demande-le.
Calcule et dessine ensuite en code, avec un script Python (numpy, shapely, matplotlib, Pillow ; installe ce qui manque avec pip ; ffmpeg sert à la vidéo). Aucun générateur d'images. Ce que les données ne contiennent pas (arbres, haies, clôtures, débords de toit, forme exacte des toits) n'est pas compté : dis-le en clair sur le dessin et à la fin.

Fais la carte des heures de soleil direct du jardin.

Le soleil. Pour la latitude et la longitude du terrain (dans `permis/site.json`), calcule toi-même la hauteur et l'azimut du soleil toutes les 10 minutes, du lever au coucher, le 21 mars, le 21 juin et le 21 décembre, avec les formules astronomiques (déclinaison, équation du temps, angle horaire), en heure légale française (UTC+1 l'hiver, UTC+2 l'été). Vérifie ton calcul sur une valeur connue : à midi solaire, hauteur = 90° − latitude + déclinaison ; écris l'écart.

Les ombres. Chaque bâtiment de `site.json` (ceux du terrain et tous les voisins à moins de 60 m) est un prisme : son contour, posé à l'altitude du terrain naturel sous lui (interpolée dans `alti.json`), monté à sa hauteur BD TOPO. Le jardin est découpé en carrés de 1 m ; chaque carré est au sol, à son altitude interpolée dans `alti.json` (le relief compte : un terrain qui monte voit plus loin). Pour chaque carré et chaque pas de 10 minutes où le soleil est au-dessus de l'horizon, le carré est au soleil si le rayon vers le soleil ne traverse aucun prisme. Additionne les heures. Écris dans `soleil.json` : pour chaque date, les heures de soleil de chaque carré, le minimum, le maximum et la moyenne sur le jardin, la part du jardin qui a au moins 6 h de soleil, et la liste de ce qui n'est pas compté.

Le dessin, en portrait : en grand le plan du jardin au 21 mars, chaque carré coloré selon ses heures de soleil (dégradé continu, du bleu-gris pour 0 h au jaune chaud pour le maximum, avec la légende en heures), la maison et les voisins en gris avec leur hauteur écrite, quelques courbes d'isolignes (2 h, 4 h, 6 h) en trait fin avec leur valeur ; en dessous, côte à côte et plus petits, le même plan au 21 juin et au 21 décembre avec la même échelle de couleurs ; un encadré de chiffres : pour chaque date, la part du jardin à 6 h et plus de soleil, et le coin le plus sombre en heures.

Ce que tu rends, dans le dossier courant :
- `soleil-jardin.png` : 1080 × 1350 en portrait, fond blanc papier, à fond perdu, trait noir net de plusieurs épaisseurs. Le niveau d'un dossier rendu par un paysagiste ou une agence d'architecture, jamais un graphique de tableur. Un cartouche propre en bas : « Les heures de soleil de ton jardin », la commune, la référence cadastrale, l'échelle, le nord, la date, une légende, « Données © IGN · Licence Ouverte 2.0 ».
- `soleil-jardin.pdf` : la même pièce sur une feuille A3 portrait, à l'échelle écrite dans le cartouche (vérifie-la avec une cote connue).
- `soleil-jardin.mp4` : 3 s, 1080 × 1350, 30 i/s, H.264, yuv420p, où le dessin se construit sous les yeux (la parcelle se trace, la maison et les voisins montent en gris, puis les ombres tournent sur le jardin du matin au soir et la carte des heures se remplit de couleur), et se termine sur l'image finale tenue les 20 dernières images. La première image n'est jamais vide.

Ouvre le PNG pour le regarder, et corrige tout texte coupé, qui se chevauche ou trop petit pour se lire sur un téléphone. Termine en disant en quelques lignes ce que la pièce montre, les chiffres que tu as calculés et ce que tu as supposé. N'invente rien sans le dire.
