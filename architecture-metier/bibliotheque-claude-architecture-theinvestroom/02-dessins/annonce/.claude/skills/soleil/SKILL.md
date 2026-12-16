---
name: soleil
description: Le soleil qui entre, fenêtre par fenêtre, heure par heure.
argument-hint: "[image du plan]"
disable-model-invocation: true
---

Fais une étude du soleil qui entre dans l'appartement, en plan, pour Paris (48,85° N), heure solaire. Calcule vraiment la hauteur et l'azimut du soleil heure par heure avec les formules astronomiques, oriente-les selon le nord du plan, et projette sur le sol de chaque pièce la tache de lumière qui passe par chaque fenêtre (allège 0,90 m, linteau 2,90 m, mur de 0,45 m sur rue et 0,28 m sur cour si le plan ne dit rien : dis-le). Ne compte pas les immeubles d'en face, et dis-le. Deux dates : le 21 décembre et le 21 juin. Le plan en gris, les taches en jaune chaud translucide, l'heure écrite à côté de chaque tache. Sous le plan, un petit tableau : pour chaque pièce, les heures de soleil direct le 21 décembre et le 21 juin. PNG : le 21 décembre, toutes les heures superposées. Vidéo : les taches glissent sur le sol de 8 h à 17 h le 21 décembre, l'heure défile.

Plan donné : $ARGUMENTS (s'il n'y a rien, prends l'image de plan du dossier courant).

Commence toujours comme ça :
1. Ouvre l'image du plan et lis-la vraiment : l'échelle graphique ou les cotes (sur un plan d'annonce sans échelle, prends la largeur d'une porte intérieure, 0,80 m environ, comme étalon, et dis-le), le nord, les pièces, les murs, les portes, les fenêtres, et les surfaces écrites par l'annonce.
2. Si `plan.json` existe déjà, réutilise-le. Sinon écris-le : pièces (nom, polygone en mètres, surface), murs (segments, épaisseur), ouvertures (type, position, largeur), nord, emprise. Écris aussi ce que tu n'as pas pu lire.
3. Vérifie ta lecture avant de dessiner : mesure les pièces entre les nus des murs, à l'échelle du plan. Les surfaces d'une annonce peuvent être fausses : ne corrige jamais ta mesure pour coller à elles. Recontrôle plutôt l'échelle sur deux éléments (l'échelle graphique et une porte), et note dans `plan.json` la surface mesurée et la surface annoncée de chaque pièce.

Dessine ensuite en code, avec un script Python (matplotlib, numpy, Pillow ; installe ce qui manque avec pip, et ffmpeg sert à la vidéo). Aucun générateur d'images : tout se calcule depuis `plan.json`.

Ce que tu rends, dans le dossier courant :
- `soleil.png` : le dessin final, 1080 × 1920 en portrait, sans marge perdue. Le dessin doit occuper au moins 70 % de la hauteur. Trait net, niveau d'un rendu d'école d'architecture ou d'agence, jamais un graphique de tableur. Pas de titre géant : un petit cartouche discret (nom du dessin, échelle graphique, nord si le dessin est en plan).
- `soleil.mp4` : 3 s, 1080 × 1920, 30 i/s, H.264, yuv420p, où le dessin se construit sous les yeux et se termine sur l'image finale tenue les 20 dernières images. La première image n'est jamais vide.

Ouvre le PNG pour le regarder, et corrige s'il y a du texte coupé ou qui se chevauche. Termine en disant en quelques lignes ce que le dessin montre, ce que tu as lu sur le plan et ce que tu as supposé parce que le plan ne le dit pas. N'invente rien sans le dire.
