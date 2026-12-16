---
name: recours
description: Ce que tu peux faire si ton loyer dépasse.
argument-hint: "[adresse à Paris, pièces, surface, époque, vide ou meublé, loyer payé]"
disable-model-invocation: true
---

Lis d'abord la fiche officielle de service-public.gouv.fr sur l'encadrement des loyers à Paris (cite-la avec sa date de vérification) et résume les étapes qui s'appliquent : vérifier le bail, demander la baisse au propriétaire, commission départementale de conciliation (gratuite), juge ; les délais selon le cas ; l'amende du propriétaire. Dessine-les en 4 étapes numérotées et un encadré pour l'amende. Vidéo : les étapes arrivent une à une. Ce n'est pas un avis juridique.

Commence toujours comme ça (réutilise les fichiers s'ils existent déjà dans le dossier) :
1. `logement.json` : lis dans $ARGUMENTS l'adresse à Paris, le nombre de pièces, la surface habitable, l'époque de construction
   (avant 1946, 1946-1970, 1971-1990, après 1990 ; si elle manque, demande-la ou prends « avant 1946 » en le disant), vide ou meublé,
   et le loyer hors charges payé s'il est donné. Géocode l'adresse avec l'API Adresse (`https://api-adresse.data.gouv.fr/search/?q=...`).
2. `quartiers.geojson` et `loyers-historique.csv` : les loyers de référence publiés par la Ville de Paris,
   `https://opendata.paris.fr/api/explore/v2.1/catalog/datasets/logement-encadrement-des-loyers/exports/csv?delimiter=%3B`
   (champs annee, id_zone, id_quartier, nom_quartier, piece, epoque, meuble_txt, ref, max, min) et les contours des 80 quartiers
   (même jeu, export geojson, une seule année). Trouve le quartier et le secteur (`id_zone`) de l'adresse.
3. `plafonds.csv` : les valeurs EN VIGUEUR viennent de l'arrêté préfectoral le plus récent, qui peut être plus récent que l'opendata.
   Celui du 12/06/2026 (applicable du 1er juillet au 24 novembre 2026) :
   `https://cdn.paris.fr/paris/2026/06/17/arrete-prefectoral-encadrement-des-loyers-12-06-2026-publie-n4wk.pdf`. Annexe 2 :
   pour chaque secteur 1 à 14, pièces 1, 2, 3, 4 et +, époques < 1946, 1946-1970, 1971-1990, > 1990, sept nombres : vide minoré,
   référence, majoré, majoration meublé, meublé minoré, référence, majoré (€/m²/mois). Lis-le avec pdfplumber et vérifie que le majoré
   vaut 1,2 × la référence. Vérifie sur la page de la Ville de Paris ou de la DRIHL s'il existe un arrêté plus récent.
Le plafond légal d'un loyer de base hors charges = loyer de référence majoré × surface habitable (complément de loyer à part).

Dessine en code avec un script Python (pandas, numpy, shapely, Pillow ou matplotlib, pyproj, pdfplumber ; installe ce qui
manque avec pip, ffmpeg sert à la vidéo). Aucun générateur d'images : tout se calcule depuis les données. Fond charbon (#181715),
textes crème (#EFE6D2), accents laiton (#C9A45C), dépassement en rouge cuivré (#D64830) ; rampe des loyers lavande (#788CD2,
moins cher) → crème → laiton → rouge cuivré (plus cher).

Ce que tu rends, dans le dossier courant :
- `recours.png` : 1080 × 1920 en portrait. Le titre et son sous-titre entre y = 300 et y = 520 (le haut de l'image reste libre),
  le dessin en dessous, une légende et la source en petit en bas (« Arrêté préfectoral · Ville de Paris (opendata) »). Textes d'au moins 26 px, lisibles sur un téléphone.
  Niveau d'une infographie de journal, jamais un graphique de tableur.
- `recours.mp4` : 3 s, 1080 × 1920, 30 i/s, H.264, yuv420p, où le dessin se construit et se termine sur l'image finale tenue les
  20 dernières images. La première image n'est jamais vide.

Ouvre le PNG pour le regarder et corrige s'il y a du texte coupé ou qui se chevauche.
Termine en disant en quelques lignes ce que montre le dessin, les chiffres clés, et ce qui est supposé. N'invente aucun chiffre ;
ce n'est pas un avis juridique, dis-le quand c'est utile.
