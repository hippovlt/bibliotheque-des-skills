#include "commun.jsxinc"
// /cartouche : ajoute le titre, le sous-titre et le cartouche de la planche en calques de texte modifiables.
var d = doc(); var W = d.width.as("px"), H = d.height.as("px");
var titre = ARGS.titre || "EXTENSION NORD-EST";
var sous = ARGS.sous || "Vue 01 · état projeté · fin de journée";
d.activeLayer = d.layers[0];
function texte(nom, contenu, taille, x, y, col, gras){
  var L = d.artLayers.add(); L.kind = LayerKind.TEXT; L.name = nom; var t = L.textItem;
  t.contents = contenu; t.size = new UnitValue(taille * 72 / d.resolution, "pt");
  t.position = [new UnitValue(x, "px"), new UnitValue(y, "px")];
  var k = new SolidColor(); k.rgb.red = col[0]; k.rgb.green = col[1]; k.rgb.blue = col[2]; t.color = k;
  try { t.font = gras ? "Arial-BoldMT" : "ArialMT"; } catch (e) {}
  voir(); return L;
}
var m = Math.round(W * 0.05);
texte("Titre", titre, Math.round(W * 0.062), m, Math.round(H * 0.12), [255,255,255], true);
texte("Sous-titre", sous, Math.round(W * 0.026), m, Math.round(H * 0.17), [255,236,214], false);
texte("Cartouche", "Planche 01 · " + (new Date()).getFullYear(), Math.round(W * 0.018), m, Math.round(H * 0.955), [255,255,255], false);
journal("cartouche ok");
