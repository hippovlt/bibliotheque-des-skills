---
name: site
description: Le site du projet : la ville en 3D, le trajet depuis la gare qui se trace jusqu'à ta parcelle.
argument-hint: "[ton projet.md]"
disable-model-invocation: true
---

Anime le site du projet décrit dans `projet.md` (s'il n'y est pas, invente un quartier pavillonnaire plausible et dis-le).

Une carte 3D vue en perspective plongeante, très douce : îlots de maisons et de petits immeubles en volumes blancs mats, rues gris très clair, quelques arbres ronds vert sauge, une rivière ou un canal bleu pâle, les noms de lieux en petites étiquettes (« Gare », « Centre », « Parc »). La caméra glisse et pivote lentement pendant que le trajet de la gare à la parcelle se trace en un trait bleu vif épais qui suit les rues. À l'arrivée, la parcelle s'allume en lavande (#9b8cf0) avec son contour, un repère tombe dessus, et une carte d'interface glisse en bas : « Ta parcelle · 620 m² » et « 12 min à pied de la gare ». La ville et le trajet sont inventés, sans fond de carte réel.

Argument donné : $ARGUMENTS

Fabrique l'animation en HTML (CSS, SVG ou canvas ; Three.js depuis un CDN si une vraie 3D aide), pilotée par une seule fonction `window.rendre(t)` qui dessine l'état exact à l'instant t, en secondes : aucune transition CSS, aucune animation CSS ni requestAnimationFrame qui avancerait toute seule. Le mouvement suit des courbes douces (ease-out marqué, léger dépassement pour ce qui arrive), avec un décalage entre les éléments, comme un motion designer.

Filme-la image par image avec Playwright en Python (`pip install playwright` si besoin, puis `p.chromium.launch(channel="chrome")` : Chrome est déjà installé, ne télécharge aucun navigateur) : page de 1080 × 1920, `device_scale_factor` 1 ; attends que les polices et les images soient chargées ; pour chaque image i de 0 à 71, appelle `rendre(i/30)` et capture la page en PNG ; puis assemble avec ffmpeg (30 i/s, H.264, yuv420p, crf 18).

Ce que tu rends, dans le dossier courant :
- `site.mp4` : 2,4 s (72 images), 1080 × 1920. Tout le mouvement tient dans les 1,7 premières secondes, puis l'image finale reste. La première image n'est jamais vide : le décor est déjà là et quelque chose bouge dès l'image 1.
- `site.png` : l'image finale, 1080 × 1920.
- `site.html` : la source de l'animation, pour la refaire avec ses propres mots.

Niveau attendu : celui d'un studio de motion design (Apple, Stripe, Linear) : une seule idée par écran, une palette resserrée, une vraie typographie (une police à empattement pour les titres d'édition, une sans-serif nette pour l'interface ; Google Fonts si le réseau répond, sinon Georgia et Segoe UI), des ombres douces, de la profondeur, aucun aspect de graphique de tableur ou de présentation scolaire. Le sujet occupe au moins 80 % de la largeur et se lit sur un téléphone : textes d'au moins 28 px, rien de coupé, rien qui se chevauche.

Avant de rendre, ouvre `site.png` et trois images de la vidéo (au début, au milieu, à la fin du mouvement) et regarde-les comme un directeur artistique exigeant : corrige et refilme tant que quelque chose est vide, maladroit, flou, coupé ou banal. Termine en disant en quelques lignes ce que montre l'animation et comment la refaire avec ses propres mots.
