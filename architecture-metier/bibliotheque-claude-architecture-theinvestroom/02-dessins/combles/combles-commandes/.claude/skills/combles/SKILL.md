---
name: combles
description: La coupe cotée du toit et le plan des combles : ce qui fait au moins 1,80 m sous plafond (et compte), ce qui fait moins (et ne compte pas).
argument-hint: "[précision facultative]"
disable-model-invocation: true
---

Maison : décrite dans `projet.txt` (dans le dossier courant). S'il manque, arrête-toi et demande-le. $ARGUMENTS

Commence toujours comme ça :
1. Lis `projet.txt`. N'invente aucune dimension : ce qui n'y est pas, tu le supposes, tu l'écris dans `hypotheses` et tu le dis à la fin.
2. Si `combles.json` existe déjà, réutilise-le tel quel (mêmes chiffres partout). Sinon, lance d'abord la démarche de `/combles`.
Dessine ensuite en code, avec un script Python (matplotlib, numpy, shapely, Pillow ; installe ce qui manque avec pip ; ffmpeg sert à la vidéo). Aucun générateur d'images. Convention : l'existant en gris (trait gris foncé, aplat gris clair), ce qui compte en vert sauge (#5B8C5A), ce qui ne compte pas en orange brûlé (#D9541E) hachuré.

Fais la coupe transversale cotée des combles et le plan des combles, et calcule ce qui compte vraiment.

Le calcul. Depuis `projet.txt` (dimensions hors tout, épaisseur des murs, pente, hauteur de la jambette ou du mur au-dessus du plancher, épaisseur du complexe de toiture et d'isolant, sens du faîtage), calcule en mètres, au nu intérieur fini (sous l'isolant) :
- la hauteur sous plafond fini au faîtage et à la jambette ;
- la distance depuis chaque mur long où la hauteur atteint 1,80 m, donc la largeur et la surface de la bande à 1,80 m et plus, sur toute la longueur intérieure ;
- la surface intérieure totale au sol des combles, et la part à moins de 1,80 m ;
- la surface de plancher créée (article R. 111-22 du code de l'urbanisme : on déduit les surfaces sous une hauteur de plafond inférieure ou égale à 1,80 m, les vides et trémies d'escalier) et la surface habitable (article R. 156-1 du code de la construction et de l'habitation : surfaces d'une hauteur sous plafond au moins égale à 1,80 m) ; dis que la loi Carrez applique le même seuil de 1,80 m.
Cite chaque texte avec son article. Vérifie toi-même chaque formule avec un second calcul indépendant (par exemple en intégrant la hauteur sur la largeur), et écris les deux résultats. Écris tout dans `combles.json` : dimensions intérieures, hauteurs, bande à 1,80 m (largeur, surface), surface au sol totale, surface qui ne compte pas, surface de plancher et surface habitable créées, `hypotheses`.

Le dessin, en portrait : en haut la coupe transversale au 1/50 (le plancher des combles, les murs coupés en noir, la toiture coupée avec son épaisseur, la ligne horizontale à 1,80 m en trait mixte, le volume au-dessus de 1,80 m teinté en vert, les deux coins sous 1,80 m hachurés en orange ; cotes : largeur intérieure, jambette, hauteur au faîtage, distance de chaque mur à la ligne des 1,80 m, pente en degrés ; une silhouette humaine de 1,80 m debout à la limite) ; en bas le plan des combles au 1/100 (contour intérieur, bande verte qui compte avec sa surface en très gros, bandes orange qui ne comptent pas avec leur surface, l'emplacement de la trémie existante s'il y en a une). Un encadré de chiffres en gros : « au sol : … m² », « qui comptent : … m² ».

Ce que tu rends, dans le dossier courant :
- `combles.png` : 1080 × 1350 en portrait, fond blanc papier, à fond perdu, trait noir net de plusieurs épaisseurs, au plus 3 couleurs sobres en plus du gris. Le niveau d'un dossier d'agence d'architecture, jamais un graphique de tableur. Un cartouche propre en bas : « Combles · coupe cotée et surfaces qui comptent », l'échelle, la date, une légende, « Maison d'exemple · données de projet.txt ».
- `combles.pdf` : la même pièce sur une feuille A3 portrait, à l'échelle écrite dans le cartouche (vérifie-la avec une cote connue).
- `combles.mp4` : 3 s, 1080 × 1350, 30 i/s, H.264, yuv420p, où le dessin se construit sous les yeux (la coupe se trace, le toit se pose, la ligne des 1,80 m descend et coupe le volume, les coins virent à l'orange, puis le plan apparaît et les surfaces s'écrivent), et se termine sur l'image finale tenue les 20 dernières images. La première image n'est jamais vide.

Ouvre le PNG pour le regarder, et corrige tout texte coupé, qui se chevauche ou trop petit pour se lire sur un téléphone. Termine en disant en quelques lignes ce que le dessin montre, les chiffres que tu as calculés, les règles citées (texte et article) et ce que tu as supposé. N'invente rien sans le dire.
