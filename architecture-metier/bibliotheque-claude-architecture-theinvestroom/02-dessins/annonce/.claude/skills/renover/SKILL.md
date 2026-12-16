---
name: renover
description: La rénovation : ce qu'on démolit en jaune, ce qu'on construit en rouge, puis le plan après travaux.
argument-hint: "[image du plan]"
disable-model-invocation: true
---

Propose une rénovation simple et crédible de cet appartement et dessine-la comme un architecte le fait pour une demande de travaux : en haut, le plan de démolition et de construction (murs conservés en gris, murs démolis en jaune avec des hachures, murs nouveaux en rouge), en bas, le plan après travaux au propre avec les nouvelles pièces nommées et leurs surfaces mesurées. Garde les murs porteurs probables (façades, refends épais) et dis lesquels tu as supposés porteurs ; ouvre plutôt les cloisons fines (cuisine ouverte sur le séjour, salle d'eau agrandie, rangements). Trois à cinq interventions numérotées, chacune expliquée en six mots. En grand : le nombre de m² de cloisons démolis ou créés, et ce que l'appartement gagne (par exemple une pièce de vie de tant de m²). Rappelle en petit qu'il faut l'avis d'un professionnel avant de toucher un mur porteur, et l'accord de la copropriété pour les parties communes. Vidéo : le plan existant, puis les murs démolis passent en jaune et s'effacent, les nouveaux se dressent en rouge, puis le plan après travaux.

Plan donné : $ARGUMENTS (s'il n'y a rien, prends l'image de plan du dossier courant).

Commence toujours comme ça :
1. Ouvre l'image du plan et lis-la vraiment : l'échelle graphique ou les cotes (sur un plan d'annonce sans échelle, prends la largeur d'une porte intérieure, 0,80 m environ, comme étalon, et dis-le), le nord, les pièces, les murs, les portes, les fenêtres, et les surfaces écrites par l'annonce.
2. Si `plan.json` existe déjà, réutilise-le. Sinon écris-le : pièces (nom, polygone en mètres, surface), murs (segments, épaisseur), ouvertures (type, position, largeur), nord, emprise. Écris aussi ce que tu n'as pas pu lire.
3. Vérifie ta lecture avant de dessiner : mesure les pièces entre les nus des murs, à l'échelle du plan. Les surfaces d'une annonce peuvent être fausses : ne corrige jamais ta mesure pour coller à elles. Recontrôle plutôt l'échelle sur deux éléments (l'échelle graphique et une porte), et note dans `plan.json` la surface mesurée et la surface annoncée de chaque pièce.

Dessine ensuite en code, avec un script Python (matplotlib, numpy, Pillow ; installe ce qui manque avec pip, et ffmpeg sert à la vidéo). Aucun générateur d'images : tout se calcule depuis `plan.json`.

Ce que tu rends, dans le dossier courant :
- `renover.png` : le dessin final, 1080 × 1920 en portrait, sans marge perdue. Le dessin doit occuper au moins 70 % de la hauteur. Trait net, niveau d'un rendu d'école d'architecture ou d'agence, jamais un graphique de tableur. Pas de titre géant : un petit cartouche discret (nom du dessin, échelle graphique, nord si le dessin est en plan).
- `renover.mp4` : 3 s, 1080 × 1920, 30 i/s, H.264, yuv420p, où le dessin se construit sous les yeux et se termine sur l'image finale tenue les 20 dernières images. La première image n'est jamais vide.

Ouvre le PNG pour le regarder, et corrige s'il y a du texte coupé ou qui se chevauche. Termine en disant en quelques lignes ce que le dessin montre, ce que tu as lu sur le plan et ce que tu as supposé parce que le plan ne le dit pas. N'invente rien sans le dire.
