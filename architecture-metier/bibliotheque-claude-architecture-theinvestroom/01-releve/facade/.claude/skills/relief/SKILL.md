---
name: relief
description: Ombres portées : la façade en relief, soleil conventionnel à 45°.
argument-hint: "[photo de la façade]"
disable-model-invocation: true
---

Fais le rendu en ombres portées de cette façade, selon la convention du dessin d'architecture : lumière venant d'en haut à gauche à 45° en plan et en élévation, donc chaque ombre portée a une longueur égale à la saillie de l'élément qui la porte. Donne une saillie plausible à chaque élément (balcons, corniches, bandeaux, appuis, embrasures des baies, lucarnes) et écris ces saillies comme supposées dans le cartouche. Élévation au trait fin, ombres en lavis gris-bleu translucide calculées géométriquement, embrasures dans l'ombre, ciel blanc. Vidéo : la façade est à plat, puis les ombres glissent et s'allongent jusqu'à leur longueur finale.

Photo donnée : $ARGUMENTS (s'il n'y a rien, prends la photo de façade du dossier courant).

Commence toujours comme ça :
1. Ouvre la photo et regarde-la vraiment : nombre de travées et de niveaux, baies, balcons, garde-corps, corniches, bandeaux, toiture et lucarnes, rez-de-chaussée.
2. Si `facade.json` existe déjà, réutilise-le. Sinon : si les verticales convergent, redresse la photo (repère les 4 coins de la façade, homographie avec numpy et Pillow) et enregistre `facade-redressee.jpg`. Relève ensuite, sur l'image redressée, en pixels puis en mètres : les axes des travées, les niveaux (planchers, appuis, linteaux), chaque baie, chaque balcon et garde-corps, les corniches et bandeaux, la toiture et ses lucarnes, les boutiques du rez-de-chaussée. Sans cote sur la photo, choisis une mesure de référence plausible (hauteur d'une baie ou d'un étage) et écris qu'elle est supposée. Écris `facade.json` avec ce relevé et ce que tu n'as pas pu lire.
3. Vérifie ta lecture avant de dessiner : superpose ton relevé en traits rouges fins sur la photo redressée (`controle.png`), regarde-le et corrige `facade.json` tant que les baies et les niveaux ne tombent pas sur la photo.

Dessine ensuite en code, avec un script Python (matplotlib, numpy, Pillow ; installe ce qui manque avec pip, et ffmpeg sert à la vidéo). Aucun générateur d'images : tout se calcule depuis `facade.json`.

Ce que tu rends, dans le dossier courant :
- `relief.png` : le dessin final, 1080 × 1920 en portrait, sans marge perdue. Cadre la façade pour qu'elle occupe au moins 85 % de la largeur et se lise sur un téléphone ; la place libre au-dessus et en dessous sert au ciel, au trottoir ou à la légende, jamais à du vide. Trait net, niveau d'un rendu d'école d'architecture ou d'agence, jamais un graphique de tableur. Pas de titre géant : un petit cartouche discret (nom du dessin, échelle graphique).
- `relief.mp4` : 3 s, 1080 × 1920, 30 i/s, H.264, yuv420p, où le dessin se construit sous les yeux et se termine sur l'image finale tenue les 20 dernières images. La première image n'est jamais vide.

Ouvre le PNG pour le regarder, et corrige s'il y a du texte coupé ou qui se chevauche. Termine en disant en quelques lignes ce que le dessin montre, ce que tu as lu sur la photo et ce que tu as supposé parce qu'elle ne le dit pas. N'invente rien sans le dire.
