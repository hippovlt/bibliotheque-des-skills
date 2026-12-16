#include "commun.jsxinc"
// /detoure : sélectionne le sujet (le bâtiment) et le copie sur son propre calque « Bâtiment détouré ».
// Il le montre seul une seconde, puis le range masqué en haut de la pile, prêt pour un photomontage.
var d = doc();
var src = calque("Retouche") || d.layers[d.layers.length - 1];
d.activeLayer = src;
var de = new ActionDescriptor(); de.putBoolean(s("sampleAllLayers"), false); executeAction(s("autoCutout"), de, DialogModes.NO); voir(900);
executeAction(s("copyToLayer"), undefined, DialogModes.NO);
var bat = d.activeLayer; bat.name = "Bâtiment détouré"; bat.move(d.layers[0], ElementPlacement.PLACEBEFORE); voir();
var vis = []; for (var i = 0; i < d.layers.length; i++){ vis.push(d.layers[i].visible); }
for (var i = 0; i < d.layers.length; i++){ if (d.layers[i] !== bat) d.layers[i].visible = false; } voir(1400);
for (var i = 0; i < d.layers.length; i++){ d.layers[i].visible = vis[i]; } bat.visible = false; voir(300);
journal("detoure ok");
