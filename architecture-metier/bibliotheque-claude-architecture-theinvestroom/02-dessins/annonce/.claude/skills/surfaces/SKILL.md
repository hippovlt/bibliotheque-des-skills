---
name: surfaces
description: Chaque pièce mesurée et comparée à la surface annoncée.
argument-hint: "[image du plan]"
disable-model-invocation: true
---

Vérifie les surfaces de l'annonce. Sur le plan redessiné au propre (murs en gris foncé, pièces en blanc), écris dans chaque pièce sa surface mesurée entre les nus des murs, en gros, et en dessous, barrée si elle est différente de plus de 3 %, la surface annoncée. Colore chaque pièce selon l'écart : vert si l'annonce est juste à 3 % près, orange de 3 à 10 % en trop, rouge au-delà. Sous le plan, un tableau net : pièce, mesuré, annoncé, écart en m² et en %, puis le total mesuré contre le total annoncé. En grand : le total mesuré, le total annoncé et l'écart en %. En petit, en bas, deux phrases justes : c'est une mesure sur plan, pas un mesurage loi Carrez (qui ne compte que les surfaces sous 1,80 m de hauteur ou plus et se fait sur place) ; et si la surface Carrez réelle est inférieure de plus d'un vingtième (5 %) à celle de l'acte de vente, l'acheteur peut demander une baisse du prix proportionnelle, dans l'année qui suit l'acte. Vidéo : le plan se trace, puis les pièces se colorent une à une pendant que leur surface s'écrit, et le total arrive à la fin.

Plan donné : $ARGUMENTS (s'il n'y a rien, prends l'image de plan du dossier courant).

Commence toujours comme ça :
1. Ouvre l'image du plan et lis-la vraiment : l'échelle graphique ou les cotes (sur un plan d'annonce sans échelle, prends la largeur d'une porte intérieure, 0,80 m environ, comme étalon, et dis-le), le nord, les pièces, les murs, les portes, les fenêtres, et les surfaces écrites par l'annonce.
2. Si `plan.json` existe déjà, réutilise-le. Sinon écris-le : pièces (nom, polygone en mètres, surface), murs (segments, épaisseur), ouvertures (type, position, largeur), nord, emprise. Écris aussi ce que tu n'as pas pu lire.
3. Vérifie ta lecture avant de dessiner : mesure les pièces entre les nus des murs, à l'échelle du plan. Les surfaces d'une annonce peuvent être fausses : ne corrige jamais ta mesure pour coller à elles. Recontrôle plutôt l'échelle sur deux éléments (l'échelle graphique et une porte), et note dans `plan.json` la surface mesurée et la surface annoncée de chaque pièce.

Dessine ensuite en code, avec un script Python (matplotlib, numpy, Pillow ; installe ce qui manque avec pip, et ffmpeg sert à la vidéo). Aucun générateur d'images : tout se calcule depuis `plan.json`.

Ce que tu rends, dans le dossier courant :
- `surfaces.png` : le dessin final, 1080 × 1920 en portrait, sans marge perdue. Le dessin doit occuper au moins 70 % de la hauteur. Trait net, niveau d'un rendu d'école d'architecture ou d'agence, jamais un graphique de tableur. Pas de titre géant : un petit cartouche discret (nom du dessin, échelle graphique, nord si le dessin est en plan).
- `surfaces.mp4` : 3 s, 1080 × 1920, 30 i/s, H.264, yuv420p, où le dessin se construit sous les yeux et se termine sur l'image finale tenue les 20 dernières images. La première image n'est jamais vide.

Ouvre le PNG pour le regarder, et corrige s'il y a du texte coupé ou qui se chevauche. Termine en disant en quelques lignes ce que le dessin montre, ce que tu as lu sur le plan et ce que tu as supposé parce que le plan ne le dit pas. N'invente rien sans le dire.
