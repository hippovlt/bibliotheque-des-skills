---
name: amenage
description: Un nouvel aménagement, avec les passages cotés.
argument-hint: "[photo de la pièce]"
disable-model-invocation: true
---

Propose un nouvel aménagement de la même pièce, sans toucher aux murs, aux fenêtres, à la porte ni aux radiateurs : en plan au 1/50, un vrai projet d'architecte d'intérieur avec trois coins nommés (par exemple travail, repas, lecture), des meubles aux dimensions courantes du commerce (écris-les), et les passages cotés en rouge, jamais moins de 0,90 m devant la porte et entre les meubles. Le bureau prend la lumière de côté, pas de dos. À côté en plus petit, l'aménagement actuel lu sur la photo, pour comparer. Une ligne dit ce qui change.

Photo donnée : $ARGUMENTS (s'il n'y a rien, prends la photo de la pièce du dossier courant).

Commence toujours comme ça :
1. Ouvre la photo et regarde-la vraiment : forme de la pièce, murs visibles, fenêtres, porte, radiateurs, sol, plafond, meubles, d'où vient la lumière.
2. Si `piece.json` existe déjà, réutilise-le. Sinon, relève la pièce par la perspective : repère le point de fuite et les lignes du sol, du plafond et des murs, puis déduis en mètres la largeur, la profondeur et la hauteur sous plafond, la position et la taille de chaque fenêtre, de la porte, des radiateurs et de chaque meuble. Prends une mesure de référence plausible (assise d'une chaise à 0,45 m, plateau d'un bureau à 0,74 m, porte de 2,04 m) et écris qu'elle est supposée. Pour le mur derrière l'appareil photo, qu'on ne voit pas, écris-le inconnu et dessine-le en tireté. Écris `piece.json` avec ce relevé et ce que tu n'as pas pu lire.
3. Vérifie ta lecture avant de dessiner : reprojette ton relevé en traits rouges fins sur la photo (`controle.png`), regarde-le et corrige `piece.json` tant que les fenêtres, la porte et les meubles ne tombent pas sur la photo.

Dessine ensuite en code, avec un script Python (matplotlib, numpy, Pillow ; installe ce qui manque avec pip, et ffmpeg sert à la vidéo). Aucun générateur d'images : tout se calcule depuis `piece.json`.

Ce que tu rends, dans le dossier courant :
- `amenage.png` : le dessin final, 1080 × 1920 en portrait, sans marge perdue. Le dessin occupe au moins 85 % de la largeur et se lit sur un téléphone : traits assez épais, textes d'au moins 26 px, couleurs franches. La place libre sert à la légende, jamais à du vide. Niveau d'un rendu d'école d'architecture ou d'agence, jamais un graphique de tableur. Pas de titre géant : un petit cartouche discret (nom du dessin, échelle graphique, nord si utile).
- `amenage.mp4` : 3 s, 1080 × 1920, 30 i/s, H.264, yuv420p, où le dessin se construit sous les yeux (les meubles actuels s'effacent, les nouveaux glissent à leur place, puis les passages se cotent) et se termine sur l'image finale tenue les 20 dernières images. La première image n'est jamais vide.

Ouvre le PNG pour le regarder, et corrige s'il y a du texte coupé ou qui se chevauche, ou un dessin trop petit. Termine en disant en quelques lignes ce que le dessin montre, ce que tu as lu sur la photo et ce que tu as supposé parce qu'elle ne le dit pas. N'invente rien sans le dire.
