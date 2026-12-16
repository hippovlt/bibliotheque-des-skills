#include "commun.jsxinc"
// /formats : enregistre le PSD calqué, puis exporte la vue en 3 formats (4:5 publication, 9:16 story, 3:2 planche)
// à côté de la photo, recadrés au centre ; les textes (titre, cartouche) sont replacés et réduits pour rester entiers.
// Le PSD et ses calques ne sont pas touchés.
var d = doc(); var W = d.width.as("px"), H = d.height.as("px");
var dossier; try { dossier = d.path; } catch (e) { dossier = Folder.desktop; }
var base = d.name.replace(/\.[^.]+$/, "").replace(/-calques$/, "");
var psd = new File(dossier + "/" + base + "-calques.psd"); var o = new PhotoshopSaveOptions(); o.layers = true; d.saveAs(psd, o, true); voir(300);
var formats = [["4x5", 4/5], ["9x16", 9/16], ["3x2", 3/2]]; var faits = [];
for (var i = 0; i < formats.length; i++){
  var r = formats[i][1]; var w = W, h = Math.round(W / r); if (h > H){ h = H; w = Math.round(H * r); }
  var x0 = Math.round((W - w) / 2), y0 = Math.round((H - h) / 2);
  var dup = d.duplicate(base + "-" + formats[i][0], false); app.activeDocument = dup; voir(300);
  dup.crop([new UnitValue(x0, "px"), new UnitValue(y0, "px"), new UnitValue(x0 + w, "px"), new UnitValue(y0 + h, "px")]); voir(400);
  var m = Math.round(w * 0.05);
  for (var k = 0; k < dup.layers.length; k++){
    var L = dup.layers[k]; if (L.kind != LayerKind.TEXT || !L.visible) continue;
    var b = L.bounds; var bx0 = b[0].as("px"), by0 = b[1].as("px"), bw = b[2].as("px") - bx0, bh = b[3].as("px") - by0;
    if (bw > w - 2 * m){ var f = (w - 2 * m) / bw * 100; L.resize(f, f, AnchorPosition.TOPLEFT); b = L.bounds; bx0 = b[0].as("px"); by0 = b[1].as("px"); bh = b[3].as("px") - by0; }
    var yv = (by0 + y0) / H * h;            // même hauteur relative que dans la vue d'origine
    yv = Math.max(m, Math.min(h - m - bh, yv));
    L.translate(new UnitValue(m - bx0, "px"), new UnitValue(yv - by0, "px"));
  }
  voir(400);
  var j = new File(dossier + "/" + base + "-" + formats[i][0] + ".jpg"); var jo = new JPEGSaveOptions(); jo.quality = 11; dup.saveAs(j, jo, true); faits.push(j.fsName);
  dup.close(SaveOptions.DONOTSAVECHANGES); app.activeDocument = d;
}
var noms = []; function lister(conteneur){ for (var i = 0; i < conteneur.layers.length; i++){ var L = conteneur.layers[i]; if (L.typename == "LayerSet") lister(L); else noms.push(L.name + (L.isBackgroundLayer ? " (fond)" : "")); } } lister(d);
journal("formats ok " + faits.join(" | "));
journal("PSD enregistré : " + psd.fsName + " · " + noms.length + " calques, tous modifiables : " + noms.join(", "));
