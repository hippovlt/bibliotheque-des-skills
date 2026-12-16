---
name: soleil
description: Le soleil sur la maison : l'ombre qui tourne de 8 h à 20 h.
argument-hint: "[ton projet.md]"
disable-model-invocation: true
---

Anime la course du soleil sur la maison du projet décrit dans `projet.md`, le 21 juin, latitude 48,7° N (région parisienne).

Une axonométrie claire de la maison et de son jardin (les deux tilleuls, la terrasse), avec le nord indiqué. L'ombre portée de la maison et des arbres tourne et change de longueur de 8 h à 20 h, calculée avec la vraie position du soleil (azimut et hauteur) à cette latitude et à cette date. Un cadran ou une horloge fine affiche l'heure qui défile, et un arc dans le ciel montre la course du soleil. À la fin, une étiquette : la terrasse au soleil de telle heure à telle heure (calculée). Lumière chaude, ombres bleu-gris transparentes, palette douce.

Argument donné : $ARGUMENTS

Fabrique l'animation en HTML (CSS, SVG ou canvas ; Three.js depuis un CDN si une vraie 3D aide), pilotée par une seule fonction `window.rendre(t)` qui dessine l'état exact à l'instant t, en secondes : aucune transition CSS, aucune animation CSS ni requestAnimationFrame qui avancerait toute seule. Le mouvement suit des courbes douces (ease-out marqué, léger dépassement pour ce qui arrive), avec un décalage entre les éléments, comme un motion designer.

Filme-la image par image avec Playwright en Python (`pip install playwright` si besoin, puis `p.chromium.launch(channel="chrome")` : Chrome est déjà installé, ne télécharge aucun navigateur) : page de 1080 × 1920, `device_scale_factor` 1 ; attends que les polices et les images soient chargées ; pour chaque image i de 0 à 71, appelle `rendre(i/30)` et capture la page en PNG ; puis assemble avec ffmpeg (30 i/s, H.264, yuv420p, crf 18).

Ce que tu rends, dans le dossier courant :
- `soleil.mp4` : 2,4 s (72 images), 1080 × 1920. Tout le mouvement tient dans les 1,7 premières secondes, puis l'image finale reste. La première image n'est jamais vide : le décor est déjà là et quelque chose bouge dès l'image 1.
- `soleil.png` : l'image finale, 1080 × 1920.
- `soleil.html` : la source de l'animation, pour la refaire avec ses propres mots.

Niveau attendu : celui d'un studio de motion design (Apple, Stripe, Linear) : une seule idée par écran, une palette resserrée, une vraie typographie (une police à empattement pour les titres d'édition, une sans-serif nette pour l'interface ; Google Fonts si le réseau répond, sinon Georgia et Segoe UI), des ombres douces, de la profondeur, aucun aspect de graphique de tableur ou de présentation scolaire. Le sujet occupe au moins 80 % de la largeur et se lit sur un téléphone : textes d'au moins 28 px, rien de coupé, rien qui se chevauche.

Avant de rendre, ouvre `soleil.png` et trois images de la vidéo (au début, au milieu, à la fin du mouvement) et regarde-les comme un directeur artistique exigeant : corrige et refilme tant que quelque chose est vide, maladroit, flou, coupé ou banal. Termine en disant en quelques lignes ce que montre l'animation et comment la refaire avec ses propres mots.
