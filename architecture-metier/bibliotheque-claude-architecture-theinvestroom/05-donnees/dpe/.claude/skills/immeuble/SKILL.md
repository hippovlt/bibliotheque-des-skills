---
name: immeuble
description: Ton immeuble, DPE par DPE.
argument-hint: "[adresse]"
disable-model-invocation: true
---

Retrouve les DPE de l'adresse donnée (même adresse BAN ; sinon les DPE à moins de 15 m) et dessine-les en grille, une case par DPE, de A à G, avec le petit plan de situation au-dessus. En grand : combien en F ou G. Rappelle qu'un logement peut avoir plusieurs DPE. Vidéo : les cases se remplissent.

Commence toujours comme ça :
1. Si `lieu.json` existe, réutilise-le. Sinon, géocode l'adresse donnée ($ARGUMENTS) avec l'API Adresse
   (`https://api-adresse.data.gouv.fr/search/?q=...`) et écris `lieu.json` (adresse, insee, lon, lat, x et y en Lambert 93).
2. Si `dpe.csv` existe, réutilise-le. Sinon, télécharge tous les DPE de la commune dans la base de l'ADEME (logements existants,
   DPE faits depuis juillet 2021) : `https://data.ademe.fr/data-fair/api/v1/datasets/dpe03existant/lines?size=10000&qs=code_insee_ban:<insee>`
   avec `select=etiquette_dpe,etiquette_ges,adresse_ban,coordonnee_cartographique_x_ban,coordonnee_cartographique_y_ban,date_etablissement_dpe,surface_habitable_logement,annee_construction,type_batiment`,
   en suivant le lien `next` jusqu'au bout. Garde les appartements (ou les maisons si la commune en a surtout), étiquette A à G,
   avec coordonnées. Écris `dpe.csv` et dis combien tu en as. Rappelle qu'un même logement peut avoir plusieurs DPE et que la base
   ne couvre que les logements diagnostiqués (vente, location), pas tout le parc.
Couleurs officielles des étiquettes : A #009036, B #55AB26, C #C8D200, D #FFED00, E #FBBA00, F #EB6909, G #E2001A.

Dessine en code avec un script Python (pandas, numpy, Pillow ou matplotlib, pyproj ; installe ce qui manque avec pip, ffmpeg
sert à la vidéo). Aucun générateur d'images : tout se calcule depuis les données. Fond charbon (#181715), bâtiments en gris
sombre (#2E2C29), textes crème (#EFE6D2), accents laiton (#C9A45C). Le fond de plan : les bâtiments de la BD TOPO de l'IGN,
service WFS public `https://data.geopf.fr/wfs/ows`, couche `BDTOPO_V3:batiment`, en EPSG:2154, par emprise (BBOX), 5 000 par page
(STARTINDEX pour la suite).

Ce que tu rends, dans le dossier courant :
- `immeuble.png` : 1080 × 1920 en portrait. Le titre et son sous-titre entre y = 300 et y = 520 (le haut de l'image reste libre),
  le dessin en dessous, une légende et la source en petit en bas (« Base DPE de l'ADEME · bâtiments BD TOPO IGN »). Textes d'au moins 26 px, lisibles sur un téléphone.
  Niveau d'une carte de journal ou d'agence, jamais un graphique de tableur.
- `immeuble.mp4` : 3 s, 1080 × 1920, 30 i/s, H.264, yuv420p, où le dessin se construit (points qui tombent, carte qui se balaie,
  barres qui montent) et se termine sur l'image finale tenue les 20 dernières images. La première image n'est jamais vide.

Ouvre le PNG pour le regarder et corrige s'il y a du texte coupé, qui se chevauche, ou une carte coupée au bord.
Termine en disant en quelques lignes ce que montre le dessin, les chiffres clés, et ce qui est supposé. N'invente aucun chiffre.
