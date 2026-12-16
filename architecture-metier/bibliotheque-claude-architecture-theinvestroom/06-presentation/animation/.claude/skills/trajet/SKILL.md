---
name: trajet
description: Une ville en 3D, un trajet qui se dessine tout seul.
argument-hint: "[ton texte]"
disable-model-invocation: true
---

Anime un trajet sur une carte 3D, à partir de ce qu'on te donne en argument (par exemple « Trajet jusqu'au studio, 4,2 km ») ; sans argument, prends cet exemple.

Une ville en volumes blancs mats vue en perspective plongeante, rues gris très clair, arbres ronds vert sauge, un fleuve bleu pâle, des étiquettes de quartiers inventés (« Vieille ville », « Gare centrale », « Parc des berges »). La caméra glisse et pivote lentement pendant que l'itinéraire se trace en un trait bleu vif épais qui suit les rues, du point de départ jusqu'à un repère d'arrivée qui tombe en place. Une carte d'interface glisse en bas : « 12 min · 4,2 km » et un bouton « Go ».

Argument donné : $ARGUMENTS

Fabrique l'animation en HTML (CSS, SVG ou canvas ; Three.js depuis un CDN si une vraie 3D aide), pilotée par une seule fonction `window.rendre(t)` qui dessine l'état exact à l'instant t, en secondes : aucune transition CSS, aucune animation CSS ni requestAnimationFrame qui avancerait toute seule. Le mouvement suit des courbes douces (ease-out marqué, léger dépassement pour ce qui arrive), avec un décalage entre les éléments, comme un motion designer.

Filme-la image par image avec Playwright en Python (`pip install playwright` si besoin, puis `p.chromium.launch(channel="chrome")` : Chrome est déjà installé, ne télécharge aucun navigateur) : page de 1080 × 1920, `device_scale_factor` 1 ; attends que les polices et les images soient chargées ; pour chaque image i de 0 à 71, appelle `rendre(i/30)` et capture la page en PNG ; puis assemble avec ffmpeg (30 i/s, H.264, yuv420p, crf 18).

Ce que tu rends, dans le dossier courant :
- `trajet.mp4` : 2,4 s (72 images), 1080 × 1920. Tout le mouvement tient dans les 1,7 premières secondes, puis l'image finale reste. La première image n'est jamais vide : le décor est déjà là et quelque chose bouge dès l'image 1.
- `trajet.png` : l'image finale, 1080 × 1920.
- `trajet.html` : la source de l'animation, pour la refaire avec ses propres mots.

Niveau attendu : celui d'un studio de motion design (Apple, Stripe, Linear) : une seule idée par écran, une palette resserrée, une vraie typographie (une police à empattement pour les titres d'édition, une sans-serif nette pour l'interface ; Google Fonts si le réseau répond, sinon Georgia et Segoe UI), des ombres douces, de la profondeur, aucun aspect de graphique de tableur ou de présentation scolaire. Le sujet occupe au moins 80 % de la largeur et se lit sur un téléphone : textes d'au moins 28 px, rien de coupé, rien qui se chevauche.

Avant de rendre, ouvre `trajet.png` et trois images de la vidéo (au début, au milieu, à la fin du mouvement) et regarde-les comme un directeur artistique exigeant : corrige et refilme tant que quelque chose est vide, maladroit, flou, coupé ou banal. Termine en disant en quelques lignes ce que montre l'animation et comment la refaire avec ses propres mots.
