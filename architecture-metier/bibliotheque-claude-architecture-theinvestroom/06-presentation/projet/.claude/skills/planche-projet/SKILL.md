---
name: planche-projet
description: Toutes les animations du projet sur une seule planche.
argument-hint: "[nom]"
disable-model-invocation: true
---

Nom : $ARGUMENTS

Assemble les images finales PNG des animations du dossier (pas les images de contrôle ni les captures intermédiaires) en une seule planche verticale, 1080 × 1920 : grille stricte de 2 colonnes et 3 rangées (ou 3 × 3 s'il y en a plus de 6), vignettes de même taille au format 9:16 recadrées au centre sans déformer, coins arrondis, marges égales, sur fond très sombre. En haut, le nom en grand ; sous chaque vignette, le nom de la commande en petit. Ne redessine rien. Rends `planche.png`, puis `planche.mp4` de 2,4 s où les vignettes apparaissent une par une (léger zoom et fondu, 3 images d'écart), image finale tenue. Termine en disant quelles images sont entrées dans la planche.
