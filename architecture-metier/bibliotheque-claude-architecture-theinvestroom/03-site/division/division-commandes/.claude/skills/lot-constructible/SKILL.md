---
name: lot-constructible
description: Sur le lot détaché par /division, l'enveloppe maximale théorique selon le règlement de la zone : retraits, emprise, hauteur, et un volume indicatif en axonométrie.
argument-hint: "[adresse ou référence cadastrale]"
disable-model-invocation: true
---

Terrain : $ARGUMENTS (une adresse, ou une référence cadastrale de 14 caractères comme 91471000BC0249).

Commence toujours comme ça :
1. Si `permis/site.json` n'existe pas, lance `python outils/donnees_permis.py "<adresse>"` (ou `python outils/donnees_permis.py --parcelle <référence>`). Il télécharge une seule fois les données publiques de l'IGN dans `permis/` : la parcelle du cadastre en mètres (x vers l'est, y vers le nord), ses côtés (sur voie ou séparatifs, longueurs), les voisins, les bâtiments BD TOPO avec leur hauteur (`sur_parcelle` vrai pour ceux du terrain), les routes, la ou les zones du PLU avec l'adresse du règlement (`zones`, `reglement_pdf`), les servitudes, une grille d'altitudes RGE ALTI (`alti.json`) et des fonds Plan IGN et photo aérienne (`fonds.json`). S'il existe, réutilise-le.
2. Lis `permis/site.json` : vérifie que la parcelle trouvée est bien celle demandée (commune, section, numéro, contenance), sinon arrête-toi et dis-le. Repère la maison existante (le bâtiment résidentiel du terrain, son contour exact) et les annexes.
3. Lis `projet.txt` : ce que le propriétaire veut faire de son terrain. S'il manque, arrête-toi et demande-le. N'invente aucune dimension : ce qui n'y est pas, tu le supposes et tu le dis.
Dessine ensuite en code, avec un script Python (matplotlib, numpy, shapely, pymupdf, Pillow ; installe ce qui manque avec pip ; ffmpeg sert à la vidéo). Aucun générateur d'images. Convention : l'existant et le lot conservé en gris (trait gris foncé, aplat gris clair), le lot détaché en orange brûlé (#D9541E), plein et bien visible.

Sur le lot B défini dans `division.json` (lance d'abord `/division` s'il n'existe pas), dessine ce qui peut se construire. Reprends `regles-division.json` et complète-le dans `regles-lot.json` avec les articles de la même zone qui font le gabarit : implantation par rapport à la voie, aux limites séparatives (latérales et fond, avec et sans vues), emprise au sol, hauteur maximale (à l'égout, à l'acrotère, au faîtage, mesurée depuis le terrain naturel selon les définitions du règlement), pleine terre ; phrase exacte et page du PDF pour chacune. Les limites du lot B se lisent comme des limites séparatives ou sur voie selon leur position (la nouvelle limite est une limite séparative).

Calcule avec shapely : la bande constructible (le lot B moins tous les retraits), l'emprise maximale autorisée (pourcentage × surface du lot), et un volume indicatif : une maison posée dans la bande, d'emprise égale à la plus petite des deux, à la hauteur maximale. Écris les chiffres dans `lot.json` : surface du lot, surface de la bande constructible, emprise maximale, hauteur maximale, nombre de niveaux qui tiennent, et une surface de plancher brute indicative (emprise × niveaux, au nu extérieur, qui surestime la surface de plancher réglementaire : dis-le).

Le dessin, en portrait : en haut le plan du lot B au 1/200 (le lot en orange clair, les retraits hachurés et cotés avec leur article, la bande constructible en orange plein, la maison existante du lot A en gris à côté pour se repérer) ; en bas une axonométrie de la parcelle entière (lot A gris avec la maison à sa hauteur, lot B avec l'enveloppe maximale en orange translucide et le volume indicatif en orange plein). Un encadré de chiffres : surface du lot, emprise max, hauteur max, surface de plancher brute indicative. Dis « enveloppe maximale théorique » et « volume indicatif », jamais « ce que tu as le droit de construire ».

Ce que tu rends, dans le dossier courant :
- `lot-constructible.png` : 1080 × 1350 en portrait, fond blanc papier, à fond perdu, trait noir net de plusieurs épaisseurs, au plus 3 couleurs sobres en plus du gris et de l'orange. Le niveau d'un dossier rendu par un géomètre ou une agence d'architecture, jamais un graphique de tableur. Un cartouche propre en bas : « Lot B · Ce qui peut se construire sur le lot détaché », la commune, la référence cadastrale, l'échelle, le nord, la date, une légende, « Données © IGN · Licence Ouverte 2.0 ».
- `lot-constructible.pdf` : la même pièce sur une feuille A3 portrait, au 1/200, à l'échelle écrite dans le cartouche (vérifie-la avec une cote connue).
- `lot-constructible.mp4` : 3 s, 1080 × 1350, 30 i/s, H.264, yuv420p, où le dessin se construit sous les yeux (le lot B se trace, les retraits le grignotent côté par côté, la bande constructible reste en orange, puis l'axonométrie apparaît et le volume monte à sa hauteur maximale), et se termine sur l'image finale tenue les 20 dernières images. La première image n'est jamais vide.

Ouvre le PNG pour le regarder, et corrige tout texte coupé, qui se chevauche ou trop petit pour se lire sur un téléphone. Termine en disant en quelques lignes ce que la pièce montre, les chiffres que tu as calculés, les règles citées (article et page) et ce que tu as supposé. N'invente rien sans le dire.
