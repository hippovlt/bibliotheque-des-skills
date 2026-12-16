---
name: terrain
description: Ce que la maison fait à la pente : déblais, remblais, soutènements.
argument-hint: "[image de la coupe]"
disable-model-invocation: true
---

Fais la coupe du terrassement : superpose le terrain naturel (trait mixte) et le terrain fini, et colore ce qui a été creusé (déblais, en ocre) et ce qui a été rapporté (remblais, en vert pâle), avec les murs de soutènement en noir. Calcule les surfaces de déblai et de remblai dans le plan de coupe en m², puis les volumes en m³ en les multipliant par la profondeur du bâtiment si elle est donnée (écris-le comme une estimation sur une tranche uniforme), et le solde (ce qu'il faut évacuer ou apporter). Écris la hauteur de terre retenue par chaque soutènement et la pente du terrain en %. En grand : le volume de terre déplacé et le solde. Vidéo : le terrain naturel se trace, puis la maison se pose, puis le déblai se creuse et le remblai se remplit, et les chiffres s'écrivent.

Coupe donnée : $ARGUMENTS (s'il n'y a rien, prends l'image de coupe du dossier courant).

Commence toujours comme ça :
1. Ouvre l'image de la coupe et lis-la vraiment : l'échelle ou les cotes, les niveaux, l'orientation, les pièces, les murs, les dalles, la toiture, les baies, le terrain.
2. Si `coupe.json` existe déjà, réutilise-le. Sinon écris-le : éléments coupés (murs, dalles, toiture, fondations : polygones en mètres), baies (position, hauteurs d'allège et de linteau), pièces (nom, contour, hauteur sous plafond), niveaux, terrain, orientation, profondeur du bâtiment si elle est donnée. Écris aussi ce que tu n'as pas pu lire.
3. Vérifie ta lecture avant de dessiner : les cotes et les niveaux recalculés depuis `coupe.json` doivent coller à ceux écrits sur la coupe (écart de 5 cm au plus), sinon corrige `coupe.json`.

Dessine ensuite en code, avec un script Python (matplotlib, numpy, Pillow ; installe ce qui manque avec pip, et ffmpeg sert à la vidéo). Aucun générateur d'images : tout se calcule depuis `coupe.json`.

Ce que tu rends, dans le dossier courant :
- `terrain.png` : le dessin final, 1080 × 1920 en portrait, sans marge perdue. La coupe étant plus large que haute, cadre-la pour qu'elle occupe au moins 85 % de la largeur et reste lisible sur un téléphone ; la place libre au-dessus et en dessous sert au ciel, au sol ou à la légende, jamais à du vide. Trait net, niveau d'un rendu d'école d'architecture ou d'agence, jamais un graphique de tableur. Pas de titre géant : un petit cartouche discret (nom du dessin, échelle graphique).
- `terrain.mp4` : 3 s, 1080 × 1920, 30 i/s, H.264, yuv420p, où le dessin se construit sous les yeux et se termine sur l'image finale tenue les 20 dernières images. La première image n'est jamais vide.

Ouvre le PNG pour le regarder, et corrige s'il y a du texte coupé ou qui se chevauche. Termine en disant en quelques lignes ce que le dessin montre, ce que tu as lu sur la coupe et ce que tu as supposé parce qu'elle ne le dit pas. N'invente rien sans le dire.
