---
name: volets
description: Les volets et menuiseries de la maison en 6 couleurs.
argument-hint: "[photo de la maison]"
disable-model-invocation: true
---

Repeins les volets, les menuiseries et la porte de la maison en 6 couleurs, sur la façade redressée, en 6 vignettes égales (2 colonnes, 3 rangées), comme une planche de choix pour un client. Les murs, la tuile et les encadrements gardent leurs vraies couleurs, prélevées sur la photo ; seules les menuiseries changent. Choisis les 6 teintes pour qu'elles s'accordent avec le nuancier des murs mesuré sur la photo (explique en une ligne pourquoi chacune va avec), dont la couleur actuelle en vignette 1. Sous chaque vignette : le nom de la teinte, son code hexadécimal et une référence RAL approchée (écrite comme approchée). En grand : la teinte que tu conseillerais et pourquoi, en une phrase. Rappelle en petit, en bas, qu'un changement de couleur des menuiseries peut demander une déclaration préalable selon la commune et le PLU.

Photo donnée : $ARGUMENTS (s'il n'y a rien, prends la photo de la maison du dossier courant).

Commence toujours comme ça :
1. Ouvre la photo et regarde-la vraiment : la maison entière, du sol au faîtage, sa façade sur rue, le nombre de niveaux (rez-de-chaussée, étage, combles), les travées de fenêtres, la porte, la toiture (tuiles, pente, débords, lucarnes, souches de cheminée), les encadrements, bandeaux et linteaux, les garde-corps, la clôture et son portail, les matériaux.
2. Si `facade.json` existe déjà, réutilise-le tel quel et ne le refais pas. Sinon, relève la façade principale par la perspective : redresse-la (homographie sur les quatre coins de la façade), compte les travées et les niveaux, puis déduis en mètres la largeur de la façade, la hauteur de chaque niveau, la hauteur à l'égout et au faîtage, la pente du toit, la largeur et la hauteur des baies. Prends des dimensions plausibles quand la photo ne les donne pas (2,8 à 3,0 m d'un plancher à l'autre dans une maison, 0,9 à 1,1 m de largeur de fenêtre, 0,9 m pour une porte d'entrée) et écris qu'elles sont supposées. Si tu reconnais le type de maison ou le lieu, dis-le en l'écrivant comme une hypothèse. Écris `facade.json` avec ce relevé et ce que tu n'as pas pu lire.
3. Vérifie ta lecture avant de dessiner : reprojette ton relevé en traits rouges fins sur la photo (`controle.png`), regarde-le et corrige `facade.json` tant que les niveaux, les travées, l'égout et le faîtage ne tombent pas sur la photo.

Dessine ensuite en code, avec un script Python (matplotlib, numpy, Pillow, OpenCV si utile ; installe ce qui manque avec pip, et ffmpeg sert à la vidéo). Aucun générateur d'images : tout se calcule depuis `facade.json` et les pixels de la photo.

Ce que tu rends, dans le dossier courant :
- `volets.png` : le dessin final, 1080 × 1920 en portrait, sans marge perdue. Le dessin occupe au moins 85 % de la largeur et se lit sur un téléphone : traits assez épais, textes d'au moins 26 px, couleurs franches. La place libre sert à la légende, jamais à du vide. Niveau d'un rendu d'école d'architecture ou d'agence, jamais un graphique de tableur. Pas de titre géant : un petit cartouche discret (nom du dessin, échelle graphique).
- `volets.mp4` : 3 s, 1080 × 1920, 30 i/s, H.264, yuv420p, où le dessin se construit sous les yeux (la façade apparaît, puis les volets changent de couleur vignette après vignette, et les noms des teintes s'écrivent) et se termine sur l'image finale tenue les 20 dernières images. La première image n'est jamais vide.

Ouvre le PNG pour le regarder, et corrige s'il y a du texte coupé ou qui se chevauche, ou un dessin trop petit. Termine en disant en quelques lignes ce que le dessin montre, ce que tu as lu sur la photo et ce que tu as supposé parce qu'elle ne le dit pas. N'invente rien sans le dire.
