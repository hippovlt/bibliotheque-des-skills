---
name: argiles
description: Le sol argileux de ta commune, bâtiment par bâtiment.
argument-hint: "[adresse]"
disable-model-invocation: true
---

Télécharge l'exposition au retrait-gonflement des argiles : WFS `https://mapsref.brgm.fr/wxs/georisques/risques`, couche `ms:ALEARG_REALISE`, sur l'emprise de la commune, `outputFormat=geojson`, `srsName=EPSG:2154` (champ `id` : 1 faible, 2 moyenne, 3 forte). Vérifie le niveau à l'adresse avec `/api/v1/rga?latlon=`. Colorie chaque bâtiment de la commune selon le niveau sous lui (forte en rouge cuivré, moyenne en laiton, faible en lavande #B9A7D9), ceux hors commune en gris, et marque l'adresse d'un rond crème. Titre « Le sol qui fissure les murs », sous-titre « les argiles gonflent l'hiver et se rétractent l'été ». En légende : la part de la commune à chaque niveau. Vidéo : la couleur se répand depuis l'adresse.

Commence toujours comme ça (réutilise les fichiers s'ils existent déjà dans le dossier) :
1. `lieu.json` : géocode l'adresse donnée ($ARGUMENTS) avec l'API Adresse (`https://api-adresse.data.gouv.fr/search/?q=...&limit=1`),
   garde le libellé, le code INSEE, la ville, lon, lat et x, y en Lambert 93 (EPSG:2154).
2. `commune.json` : le contour de la commune, `https://geo.api.gouv.fr/communes/<insee>?fields=nom,contour,population&geometry=contour&format=json`.
   Pour Paris, Lyon et Marseille, prends l'arrondissement.
3. `batiments.json` : les bâtiments de la BD TOPO de l'IGN sur l'emprise de la commune (avec une petite marge), service WFS
   `https://data.geopf.fr/wfs/ows`, couche `BDTOPO_V3:batiment`, EPSG:2154, 5 000 par page (STARTINDEX), avec les champs
   `usage_1` et `nombre_de_logements`.
L'API Géorisques est publique et sans clé : `https://georisques.gouv.fr/api/v1/...` (paramètres `latlon=<lon>,<lat>`,
`code_insee`, `rayon` en mètres, `page`, `page_size` jusqu'à 100 ; suis les pages jusqu'à `total_pages`).

Dessine en code avec un script Python (pandas, numpy, shapely, Pillow ou matplotlib, pyproj ; installe ce qui manque avec
pip, ffmpeg sert à la vidéo). Aucun générateur d'images : tout se calcule depuis les données. Fond charbon (#181715), bâtiments en
gris sombre (#2E2C29), textes crème (#EFE6D2), accents laiton (#C9A45C), risque fort en rouge cuivré (#D64830).

Ce que tu rends, dans le dossier courant :
- `argiles.png` : 1080 × 1920 en portrait. Le titre et son sous-titre entre y = 300 et y = 520 (le haut de l'image reste libre),
  le dessin en dessous, une légende et la source en petit en bas (« Géorisques (BRGM, ministère) · bâtiments BD TOPO IGN »). Textes d'au moins 26 px, lisibles sur un téléphone.
  Niveau d'une carte de journal ou d'agence, jamais un graphique de tableur.
- `argiles.mp4` : 3 s, 1080 × 1920, 30 i/s, H.264, yuv420p, où le dessin se construit (couleur qui se répand, points qui tombent,
  barres qui arrivent) et se termine sur l'image finale tenue les 20 dernières images. La première image n'est jamais vide.

Ouvre le PNG pour le regarder et corrige s'il y a du texte coupé, qui se chevauche, ou une carte coupée au bord.
Termine en disant en quelques lignes ce que montre le dessin, les chiffres clés, et ce qui est supposé. N'invente aucun chiffre :
ce sont des données publiques de prévention, pas un diagnostic du terrain ; dis-le quand c'est utile.
