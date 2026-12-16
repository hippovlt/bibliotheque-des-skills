---
name: ta-rue
description: Ta rue, vente par vente : les deux ventes les plus éloignées pour une surface proche.
argument-hint: "[adresse, type, surface]"
disable-model-invocation: true
---

Zoome sur la rue de l'adresse (le tracé de la voie vient de la couche `BDTOPO_V3:troncon_de_route`, champ `nom_voie_ban_gauche`, surligné en laiton). Les ventes de la rue en points colorés, les autres en gris. Parmi les ventes de la rue de surface proche du bien (± 15 %), mets en étiquette la plus chère et la moins chère au m² : numéro, surface, date, prix, prix au m². En petit : l'écart en euros. Vidéo : les points de la rue tombent, puis les deux étiquettes.

Commence toujours comme ça :
1. Si `bien.json` existe, réutilise-le. Sinon, lis l'adresse, le type et la surface donnés ($ARGUMENTS, ex. « 100 rue Oberkampf
   75011 Paris, T3, 62 m² »), géocode l'adresse avec l'API Adresse (`https://api-adresse.data.gouv.fr/search/?q=...`), garde le
   code INSEE et les coordonnées, et écris `bien.json` (adresse, insee, lon, lat, x et y en Lambert 93, type, pièces, surface).
2. Si `ventes.csv` existe, réutilise-le. Sinon, télécharge les ventes DVF géolocalisées de la commune, années 2021 à la dernière
   disponible : `https://files.data.gouv.fr/geo-dvf/latest/csv/<année>/communes/<département>/<insee>.csv` (suivre les
   redirections). Pour Paris, Lyon et Marseille, prends le code de l'arrondissement. Garde seulement les ventes (`nature_mutation`
   = Vente) d'un seul appartement (une mutation qui ne contient qu'un appartement, des dépendances au plus), surface > 9 m²,
   et retire les prix au m² aberrants (moins de 0,4 fois ou plus de 2,5 fois la médiane de la commune). Écris `ventes.csv`
   (date, année, valeur, numéro, voie, surface, pièces, prix au m², lon, lat, x, y) et dis combien de ventes tu as gardées.
   Rappelle que DVF ne donne ni l'étage, ni l'état, ni le DPE : un prix bas peut être un logement occupé, un viager ou à rénover.

Dessine en code avec un script Python (pandas, numpy, Pillow ou matplotlib, pyproj ; installe ce qui manque avec pip, ffmpeg
sert à la vidéo). Aucun générateur d'images : tout se calcule depuis les données. Fond charbon (#181715), bâtiments en gris
sombre (#2E2C29), textes crème (#EFE6D2), accents laiton (#C9A45C). Le fond de plan : les bâtiments de la BD TOPO de l'IGN,
service WFS public `https://data.geopf.fr/wfs/ows`, couche `BDTOPO_V3:batiment`, en EPSG:2154, par emprise (BBOX), 5 000 par page
(STARTINDEX pour la suite).

Ce que tu rends, dans le dossier courant :
- `ta-rue.png` : 1080 × 1920 en portrait. Le titre et son sous-titre entre y = 300 et y = 520 (le haut de l'image reste libre),
  le dessin en dessous, une légende et la source en petit en bas (« Ventes DVF, data.gouv.fr · bâtiments BD TOPO IGN »). Textes d'au moins 26 px, lisibles sur un téléphone.
  Niveau d'une carte de journal ou d'agence, jamais un graphique de tableur.
- `ta-rue.mp4` : 3 s, 1080 × 1920, 30 i/s, H.264, yuv420p, où le dessin se construit (points qui tombent, carte qui se balaie,
  barres qui montent) et se termine sur l'image finale tenue les 20 dernières images. La première image n'est jamais vide.

Ouvre le PNG pour le regarder et corrige s'il y a du texte coupé, qui se chevauche, ou une carte coupée au bord.
Termine en disant en quelques lignes ce que montre le dessin, les chiffres clés, et ce qui est supposé. N'invente aucun chiffre.
