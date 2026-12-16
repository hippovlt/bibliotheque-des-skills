---
name: plan
description: Le plan qui se dessine : murs, portes, cotes et surfaces.
argument-hint: "[ton projet.md]"
disable-model-invocation: true
---

Anime le plan du rez-de-chaussée du projet décrit dans `projet.md`.

Un vrai plan d'architecte, à l'échelle, sur fond papier blanc cassé : les murs se tracent au trait puis se remplissent en noir (poché), les cloisons plus fines suivent, les portes s'ouvrent avec leur arc, la baie coulissante se pose, puis les cotes extérieures s'écrivent et chaque pièce reçoit son nom et sa surface (exactement celles de `projet.md`). Un petit nord et une échelle graphique discrets. Le plan doit être juste : les surfaces des pièces dessinées correspondent à peu près aux surfaces écrites, les portes ont 0,90 m, les murs extérieurs 0,30 m. Une seule couleur d'accent, lavande (#9b8cf0), pour le séjour.

Argument donné : $ARGUMENTS

Fabrique l'animation en HTML (CSS, SVG ou canvas ; Three.js depuis un CDN si une vraie 3D aide), pilotée par une seule fonction `window.rendre(t)` qui dessine l'état exact à l'instant t, en secondes : aucune transition CSS, aucune animation CSS ni requestAnimationFrame qui avancerait toute seule. Le mouvement suit des courbes douces (ease-out marqué, léger dépassement pour ce qui arrive), avec un décalage entre les éléments, comme un motion designer.

Filme-la image par image avec Playwright en Python (`pip install playwright` si besoin, puis `p.chromium.launch(channel="chrome")` : Chrome est déjà installé, ne télécharge aucun navigateur) : page de 1080 × 1920, `device_scale_factor` 1 ; attends que les polices et les images soient chargées ; pour chaque image i de 0 à 71, appelle `rendre(i/30)` et capture la page en PNG ; puis assemble avec ffmpeg (30 i/s, H.264, yuv420p, crf 18).

Ce que tu rends, dans le dossier courant :
- `plan.mp4` : 2,4 s (72 images), 1080 × 1920. Tout le mouvement tient dans les 1,7 premières secondes, puis l'image finale reste. La première image n'est jamais vide : le décor est déjà là et quelque chose bouge dès l'image 1.
- `plan.png` : l'image finale, 1080 × 1920.
- `plan.html` : la source de l'animation, pour la refaire avec ses propres mots.

Niveau attendu : celui d'un studio de motion design (Apple, Stripe, Linear) : une seule idée par écran, une palette resserrée, une vraie typographie (une police à empattement pour les titres d'édition, une sans-serif nette pour l'interface ; Google Fonts si le réseau répond, sinon Georgia et Segoe UI), des ombres douces, de la profondeur, aucun aspect de graphique de tableur ou de présentation scolaire. Le sujet occupe au moins 80 % de la largeur et se lit sur un téléphone : textes d'au moins 28 px, rien de coupé, rien qui se chevauche.

Avant de rendre, ouvre `plan.png` et trois images de la vidéo (au début, au milieu, à la fin du mouvement) et regarde-les comme un directeur artistique exigeant : corrige et refilme tant que quelque chose est vide, maladroit, flou, coupé ou banal. Termine en disant en quelques lignes ce que montre l'animation et comment la refaire avec ses propres mots.
