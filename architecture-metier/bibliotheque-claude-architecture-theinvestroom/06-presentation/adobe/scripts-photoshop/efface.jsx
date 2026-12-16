#include "commun.jsxinc"
// /efface : copie la photo sur un calque « Retouche » (l'original reste intact dessous)
// et efface la zone donnée (zone=x0,y0,x1,y1 en % de l'image) par remplissage d'après le contenu.
var d = doc(); var W = d.width.as("px"), H = d.height.as("px");
var z = (ARGS.zone || "5.5,62,22.5,71.5").split(",");
d.activeLayer = d.layers[d.layers.length - 1];
var ret = d.activeLayer.duplicate(); ret.name = "Retouche"; d.activeLayer = ret; voir();
selectionRect(W*z[0]/100, H*z[1]/100, W*z[2]/100, H*z[3]/100); voir(700);
d.selection.expand(new UnitValue(6, "px")); voir(300);
var de = new ActionDescriptor(); de.putEnumerated(c("Usng"), c("FlCn"), s("contentAware")); de.putUnitDouble(c("Opct"), c("#Prc"), 100); de.putEnumerated(c("Md  "), c("BlnM"), c("Nrml"));
executeAction(c("Fl  "), de, DialogModes.NO); voir(500);
d.selection.deselect(); voir(300);
journal("efface ok");
