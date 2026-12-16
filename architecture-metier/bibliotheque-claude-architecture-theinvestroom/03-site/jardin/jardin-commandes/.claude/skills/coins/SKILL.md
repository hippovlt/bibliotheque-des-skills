---
name: coins
description: Où mettre le potager, la terrasse, la piscine et l'abri, d'après la carte des heures de soleil de /soleil-jardin.
argument-hint: "[adresse ou référence cadastrale]"
disable-model-invocation: true
---

Terrain : $ARGUMENTS (une adresse, ou une référence cadastrale de 14 caractères comme 91661000AI0170).

Commence toujours comme ça :
1. Si `permis/site.json` n'existe pas, lance `python outils/donnees_permis.py "<adresse>"` (ou `python outils/donnees_permis.py --parcelle <référence>`). Il télécharge une seule fois les données publiques de l'IGN dans `permis/` : la parcelle du cadastre en mètres (x vers l'est, y vers le nord), ses côtés, les voisins, les bâtiments BD TOPO avec leur hauteur (`sur_parcelle` vrai pour ceux du terrain), les routes, une grille d'altitudes RGE ALTI (`alti.json`) et des fonds Plan IGN et photo aérienne (`fonds.json`). S'il existe, réutilise-le.
2. Lis `permis/site.json` : vérifie que la parcelle trouvée est bien celle demandée (commune, section, numéro, contenance), sinon arrête-toi et dis-le. Repère la maison (le bâtiment résidentiel du terrain) et les annexes. Le jardin, c'est la parcelle moins les bâtiments.
3. Lis `projet.txt` : ce que le propriétaire veut mettre dans son jardin. S'il manque, arrête-toi et demande-le.
Calcule et dessine ensuite en code, avec un script Python (numpy, shapely, matplotlib, Pillow ; installe ce qui manque avec pip ; ffmpeg sert à la vidéo). Aucun générateur d'images. Ce que les données ne contiennent pas (arbres, haies, clôtures, débords de toit, forme exacte des toits) n'est pas compté : dis-le en clair sur le dessin et à la fin.

Dis où mettre chaque chose que `projet.txt` demande, en partant de `soleil.json` (lance d'abord la démarche de `/soleil-jardin` s'il n'existe pas : mêmes chiffres partout).

Les critères, écris-les et dis d'où ils viennent (règle d'usage de jardinier ou de paysagiste, pas une loi) :
- potager : au moins 6 h de soleil direct au 21 mars (le début des semis), loin des murs au nord ;
- terrasse : du soleil en fin d'après-midi au printemps et en automne, et de l'ombre entre 13 h et 16 h le 21 juin ;
- piscine : le maximum de soleil le 21 juin entre 11 h et 18 h, et à plus de 3 m des limites ;
- abri de jardin : le coin le plus sombre, là où rien d'autre ne pousse ;
- tout ce que `projet.txt` demande d'autre, avec un critère que tu justifies.
Pour chaque élément, cherche dans le jardin (en évitant la maison, les autres éléments et 1 m le long des limites) l'emplacement d'une taille réaliste (prends celle de `projet.txt`, sinon suppose-la et dis-le) qui maximise son critère ; écris dans `coins.json` son rectangle, son critère, la valeur obtenue et la valeur au pire endroit du jardin pour comparer.

Le dessin, en portrait : le plan du jardin avec la carte du 21 mars en fond très pâle, chaque élément posé à sa place en aplat franc avec une icône simple dessinée en code et son nom, une flèche de son critère (« 7 h 20 de soleil le 21 mars ») ; le pire endroit marqué d'une croix discrète avec sa valeur (« ici, 1 h 40 ») ; une légende courte des critères en bas.

Ce que tu rends, dans le dossier courant :
- `coins.png` : 1080 × 1350 en portrait, fond blanc papier, à fond perdu, trait noir net de plusieurs épaisseurs. Le niveau d'un dossier rendu par un paysagiste ou une agence d'architecture, jamais un graphique de tableur. Un cartouche propre en bas : « Où mettre quoi dans ton jardin », la commune, la référence cadastrale, l'échelle, le nord, la date, une légende, « Données © IGN · Licence Ouverte 2.0 ».
- `coins.pdf` : la même pièce sur une feuille A3 portrait, à l'échelle écrite dans le cartouche (vérifie-la avec une cote connue).
- `coins.mp4` : 3 s, 1080 × 1350, 30 i/s, H.264, yuv420p, où le dessin se construit sous les yeux (la carte du jardin apparaît en pâle, puis chaque élément vient se poser à sa place, l'un après l'autre, avec son chiffre), et se termine sur l'image finale tenue les 20 dernières images. La première image n'est jamais vide.

Ouvre le PNG pour le regarder, et corrige tout texte coupé, qui se chevauche ou trop petit pour se lire sur un téléphone. Termine en disant en quelques lignes ce que la pièce montre, les chiffres que tu as calculés et ce que tu as supposé. N'invente rien sans le dire.
