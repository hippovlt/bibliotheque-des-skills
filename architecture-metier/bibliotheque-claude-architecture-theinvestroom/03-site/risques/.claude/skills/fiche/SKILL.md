---
name: fiche
description: La fiche de risques de ton adresse, ligne par ligne.
argument-hint: "[adresse]"
disable-model-invocation: true
---

Une fiche en 6 à 8 lignes, chacune avec un trait de couleur (rouge = fort, laiton = à savoir, vert = faible) : argiles (niveau à l'adresse), plan de prévention des mouvements de terrain (oui / non), anciens sites industriels à 500 m, catastrophes reconnues depuis la première, inondation (risques recensés), séisme (`/api/v1/zonage_sismique?latlon=`, zone sur 5), radon (`/api/v1/radon?code_insee=`, potentiel sur 3). En haut, un petit plan de 900 m autour de l'adresse coloré par les argiles. Titre « La fiche de ton adresse », l'adresse en sous-titre. En petit : « Ce que dit Géorisques, pas un diagnostic de ton terrain ». Vidéo : les lignes arrivent une à une.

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
- `fiche.png` : 1080 × 1920 en portrait. Le titre et son sous-titre entre y = 300 et y = 520 (le haut de l'image reste libre),
  le dessin en dessous, une légende et la source en petit en bas (« Géorisques (BRGM, ministère) · bâtiments BD TOPO IGN »). Textes d'au moins 26 px, lisibles sur un téléphone.
  Niveau d'une carte de journal ou d'agence, jamais un graphique de tableur.
- `fiche.mp4` : 3 s, 1080 × 1920, 30 i/s, H.264, yuv420p, où le dessin se construit (couleur qui se répand, points qui tombent,
  barres qui arrivent) et se termine sur l'image finale tenue les 20 dernières images. La première image n'est jamais vide.

Ouvre le PNG pour le regarder et corrige s'il y a du texte coupé, qui se chevauche, ou une carte coupée au bord.
Termine en disant en quelques lignes ce que montre le dessin, les chiffres clés, et ce qui est supposé. N'invente aucun chiffre :
ce sont des données publiques de prévention, pas un diagnostic du terrain ; dis-le quand c'est utile.
