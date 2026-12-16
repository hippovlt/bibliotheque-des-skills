---
name: nuancier
description: Le nuancier des matériaux, mesuré sur la photo.
argument-hint: "[photo de la façade]"
disable-model-invocation: true
---

Fais le nuancier de la façade comme une planche de matériaux d'agence : prélève les couleurs dans les pixels de la photo (médiane d'une petite zone, jamais une couleur inventée) pour chaque matériau visible : la pierre en partie haute et en partie basse, le zinc ou l'ardoise du toit, la ferronnerie des balcons, les menuiseries, la devanture, les souches de cheminée. À gauche, la façade redressée en petit avec un point numéroté à chaque prélèvement ; à droite, une pastille par matériau avec son nom, sa valeur hexadécimale et une nuance de type NCS approchée (écrite comme approchée). En grand : la couleur dominante de la façade et sa part de la surface, mesurée en comptant les pixels proches d'elle.

Photo donnée : $ARGUMENTS (s'il n'y a rien, prends la photo de façade du dossier courant).

Commence toujours comme ça :
1. Ouvre la photo et regarde-la vraiment : l'immeuble entier, du trottoir au faîtage, ses façades visibles (une ou deux si c'est un angle), le nombre de niveaux (rez-de-chaussée, entresol, étages, combles), les travées de fenêtres, les balcons filants ou isolés, les corniches et bandeaux, la toiture (zinc, ardoise, lucarnes, souches de cheminée), les devantures et auvents du rez-de-chaussée, les matériaux.
2. Si `facade.json` existe déjà, réutilise-le tel quel et ne le refais pas. Sinon, relève la façade principale (la plus large visible) par la perspective : redresse-la (homographie sur les quatre coins de la façade), compte les travées et les niveaux, puis déduis en mètres la largeur de la façade, la hauteur de chaque niveau, la hauteur à l'égout et au faîtage, la largeur et la hauteur des baies, la position des balcons. Prends des dimensions plausibles quand la photo ne les donne pas (3,0 à 3,3 m pour un étage courant, 4 à 5 m pour un rez-de-chaussée avec entresol, 1,1 à 1,3 m de largeur de fenêtre) et écris qu'elles sont supposées. Si tu reconnais le lieu, dis-le en l'écrivant comme une hypothèse. Écris `facade.json` avec ce relevé et ce que tu n'as pas pu lire.
3. Vérifie ta lecture avant de dessiner : reprojette ton relevé en traits rouges fins sur la photo (`controle.png`), regarde-le et corrige `facade.json` tant que les niveaux, les travées et l'égout ne tombent pas sur la photo.

Dessine ensuite en code, avec un script Python (matplotlib, numpy, Pillow, OpenCV si utile ; installe ce qui manque avec pip, et ffmpeg sert à la vidéo). Aucun générateur d'images : tout se calcule depuis `facade.json` et les pixels de la photo.

Ce que tu rends, dans le dossier courant :
- `nuancier.png` : le dessin final, 1080 × 1920 en portrait, sans marge perdue. Le dessin occupe au moins 85 % de la largeur et se lit sur un téléphone : traits assez épais, textes d'au moins 26 px, couleurs franches. La place libre sert à la légende, jamais à du vide. Niveau d'un rendu d'école d'architecture ou d'agence, jamais un graphique de tableur. Pas de titre géant : un petit cartouche discret (nom du dessin, échelle graphique).
- `nuancier.mp4` : 3 s, 1080 × 1920, 30 i/s, H.264, yuv420p, où le dessin se construit sous les yeux (les points de prélèvement apparaissent sur la façade, puis chaque pastille se remplit de sa couleur et son code s'écrit) et se termine sur l'image finale tenue les 20 dernières images. La première image n'est jamais vide.

Ouvre le PNG pour le regarder, et corrige s'il y a du texte coupé ou qui se chevauche, ou un dessin trop petit. Termine en disant en quelques lignes ce que le dessin montre, ce que tu as lu sur la photo et ce que tu as supposé parce qu'elle ne le dit pas. N'invente rien sans le dire.
