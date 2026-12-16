---
name: amenager
description: Le plan aménagé des combles dans la surface qui compte : pièces, escalier, fenêtres de toit, et l'autorisation à demander.
argument-hint: "[précision facultative]"
disable-model-invocation: true
---

Maison : décrite dans `projet.txt` (dans le dossier courant). S'il manque, arrête-toi et demande-le. $ARGUMENTS

Commence toujours comme ça :
1. Lis `projet.txt`. N'invente aucune dimension : ce qui n'y est pas, tu le supposes, tu l'écris dans `hypotheses` et tu le dis à la fin.
2. Si `combles.json` existe déjà, réutilise-le tel quel (mêmes chiffres partout). Sinon, lance d'abord la démarche de `/combles`.
Dessine ensuite en code, avec un script Python (matplotlib, numpy, shapely, Pillow ; installe ce qui manque avec pip ; ffmpeg sert à la vidéo). Aucun générateur d'images. Convention : l'existant en gris (trait gris foncé, aplat gris clair), ce qui compte en vert sauge (#5B8C5A), ce qui ne compte pas en orange brûlé (#D9541E) hachuré.

Fais le plan aménagé des combles, en partant de `combles.json` (la bande à 1,80 m et plus).

L'aménagement, d'après ce que `projet.txt` demande (pièces voulues) : place chaque pièce principale pour que sa partie à 1,80 m et plus fasse au moins 9 m² et au moins 2,20 m de hauteur sur une partie de sa surface (article R. 156-1 et suivants du code de la construction et de l'habitation : surface et volume habitables minimum d'une pièce principale, cite-les), la salle d'eau là où la hauteur le permet devant le lavabo et dans la douche, le rangement dans les parties basses (sous 1,80 m, elles servent de placard). L'escalier arrive sous le faîtage, là où l'échappée est la plus grande : donne sa trémie, son nombre de marches, la hauteur et le giron (règle de Blondel 2h + g entre 60 et 64 cm), et l'échappée en arrivant (au moins 1,90 m, viser 2,00 m). Les fenêtres de toit : une au moins par pièce principale, surface vitrée d'au moins 1/6 de la surface de la pièce pour un bon éclairage (dis que c'est une règle d'usage et non une obligation), positionnées entre chevrons.

L'autorisation : additionne la surface de plancher créée (de `combles.json`) à celle de la maison (`projet.txt`). Dis ce qu'il faut déposer : déclaration préalable si la surface de plancher créée fait au plus 20 m² (40 m² en zone urbaine d'un PLU, sauf si le total dépasse alors 150 m²), sinon permis de construire (article R. 421-17 et R. 421-14 du code de l'urbanisme) ; et si le total dépasse 150 m², l'architecte est obligatoire (article R. 431-2). Dis aussi qu'une fenêtre de toit modifie l'aspect extérieur, donc demande une déclaration préalable même sans surface créée. Écris tout dans `amenagement.json`.

Le dessin, en portrait : le plan aménagé au 1/50 (bande à 1,80 m et plus en blanc, parties basses grisées avec « rangement », chaque pièce nommée avec sa surface qui compte, les fenêtres de toit en bleu, l'escalier avec son sens de montée et ses marches numérotées, l'échappée cotée) ; en dessous, un petit encadré « autorisation » : surface créée, total maison, ce qu'il faut déposer, architecte oui ou non, avec l'article.

Ce que tu rends, dans le dossier courant :
- `amenager.png` : 1080 × 1350 en portrait, fond blanc papier, à fond perdu, trait noir net de plusieurs épaisseurs, au plus 3 couleurs sobres en plus du gris. Le niveau d'un dossier d'agence d'architecture, jamais un graphique de tableur. Un cartouche propre en bas : « Combles · plan aménagé, escalier et autorisation », l'échelle, la date, une légende, « Maison d'exemple · données de projet.txt ».
- `amenager.pdf` : la même pièce sur une feuille A3 portrait, à l'échelle écrite dans le cartouche (vérifie-la avec une cote connue).
- `amenager.mp4` : 3 s, 1080 × 1350, 30 i/s, H.264, yuv420p, où le dessin se construit sous les yeux (le contour des combles apparaît, les parties basses se grisent, les cloisons se tirent pièce par pièce, l'escalier se dessine marche par marche, les fenêtres de toit se posent et l'encadré de l'autorisation s'écrit), et se termine sur l'image finale tenue les 20 dernières images. La première image n'est jamais vide.

Ouvre le PNG pour le regarder, et corrige tout texte coupé, qui se chevauche ou trop petit pour se lire sur un téléphone. Termine en disant en quelques lignes ce que le dessin montre, les chiffres que tu as calculés, les règles citées (texte et article) et ce que tu as supposé. N'invente rien sans le dire.
