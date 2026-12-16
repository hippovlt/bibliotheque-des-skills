---
name: dp2
description: DP2, plan de masse existant et projet, coté, avec la piscine de projet.txt.
argument-hint: "[adresse ou référence cadastrale]"
disable-model-invocation: true
---

Terrain : $ARGUMENTS (une adresse, ou une référence cadastrale de 14 caractères comme 91471000BA0450).

Commence toujours comme ça :
1. Si `permis/site.json` n'existe pas, lance `python outils/donnees_permis.py "<adresse>"` (ou `python outils/donnees_permis.py --parcelle <référence>`). Il télécharge une seule fois les données publiques de l'IGN dans `permis/` : la parcelle du cadastre en mètres (x vers l'est, y vers le nord), ses côtés (sur voie ou séparatifs, longueurs), les voisins, les bâtiments BD TOPO avec leur hauteur (`sur_parcelle` vrai pour ceux du terrain), les routes, la zone du PLU, les servitudes (`prescriptions_et_servitudes`), une grille d'altitudes RGE ALTI au pas de 2 m (`alti.json`) et des fonds Plan IGN et photo aérienne (`fonds.json` donne les mètres par pixel et le contour de la parcelle déjà en pixels). S'il existe, réutilise-le.
2. Lis `permis/site.json` : vérifie que la parcelle trouvée est bien celle demandée (commune, section, numéro, contenance), sinon arrête-toi et dis-le. Repère la maison existante : le bâtiment résidentiel du terrain, son contour exact et sa hauteur. Lis les servitudes et les prescriptions : si le terrain est concerné par un plan de prévention des risques, un périmètre de monument historique, un site protégé ou des éléments de paysage à préserver, écris-le en rouge dans le cartouche (« Terrain en zone … : règlement à vérifier ») et dis-le à la fin.
3. Lis `projet.txt` : c'est l'existant et le projet (piscine, plage, local technique…). S'il manque, arrête-toi et demande-le. N'invente aucune dimension : ce qui n'y est pas, tu le supposes et tu le dis.
Dessine ensuite en code, avec un script Python (matplotlib, numpy, shapely, Pillow ; installe ce qui manque avec pip ; ffmpeg sert à la vidéo). Aucun générateur d'images : tout se calcule depuis `permis/` et `projet.txt`. Convention de tout le dossier : l'existant en gris (trait gris foncé, aplat gris clair), le projet en orange brûlé (#D9541E), plein et bien visible.

Fais la pièce DP2 de la déclaration préalable : le plan de masse, coté dans les trois dimensions. Au 1/200, orienté nord en haut, la parcelle entière et 5 m autour :
- les limites de la parcelle en trait fort, chaque côté coté en mètres, la limite sur voie distinguée des limites séparatives, la voie nommée, les bâtiments voisins en gris très clair ;
- la maison existante et ses annexes avec leur vrai contour, en gris, la hauteur lue dans la BD TOPO écrite dessus ;
- la piscine de `projet.txt` en orange (le bassin plein, la plage en orange clair), placée comme décrit, ses dimensions cotées, et les distances du bassin aux limites séparatives, à la voie et à la maison, cotées en mètres ; le local technique s'il y en a un ; l'altitude NGF du terrain naturel aux quatre angles du bassin, interpolée dans `alti.json` (comme « TN 53,42 »), et la cote de la margelle choisie ;
- le trait de coupe A-A de la pièce DP3 (qui traverse le bassin dans sa longueur), et le point et l'angle de prise de vue de la photo DP7 (petit cône numéroté 7) ;
- un encadré « surfaces » : surface du terrain, emprise de la maison, surface du bassin (qui compte dans l'emprise au sol et la taxe d'aménagement), surface de la plage, pleine terre restante, et la zone du PLU lue dans `site.json`.

Ce que tu rends, dans le dossier courant :
- `dp2.png` : 1080 × 1350 en portrait, fond blanc papier, à fond perdu, trait noir net de plusieurs épaisseurs, au plus 3 couleurs sobres en plus du gris et de l'orange du projet. Le niveau d'un dossier rendu par une agence d'architecture, jamais un graphique de tableur. Un cartouche propre en bas : « DP2 · Plan de masse », la commune, la référence cadastrale, l'échelle, le nord, la date, une légende « existant / projet », « Données © IGN · Licence Ouverte 2.0 ».
- `dp2.pdf` : la même pièce sur une feuille A3, au 1/200, à l'échelle écrite dans le cartouche (vérifie-la avec une cote connue).
- `dp2.mp4` : 3 s, 1080 × 1350, 30 i/s, H.264, yuv420p, où le dessin se construit sous les yeux (la parcelle se trace, la maison existante apparaît en gris, puis le bassin se pose en orange et les distances aux limites s'écrivent), et se termine sur l'image finale tenue les 20 dernières images. La première image n'est jamais vide.

Ouvre le PNG pour le regarder, et corrige tout texte coupé, qui se chevauche ou trop petit pour se lire sur un téléphone. Termine en disant en quelques lignes ce que la pièce montre, les chiffres que tu as calculés et ce que tu as supposé. N'invente rien sans le dire.
