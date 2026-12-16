#include "commun.jsxinc"
// /ciel : sélectionne le ciel (Sélection > Ciel) et pose un ciel de fin de journée
// sur un calque de dégradé modifiable, masqué au ciel.
var d = doc();
if (calque("Retouche")) d.activeLayer = calque("Retouche");
executeAction(s("selectSky"), undefined, DialogModes.NO); voir(800);
d.selection.feather(new UnitValue(2, "px"));
var g = new ActionDescriptor(); g.putString(c("Nm  "), "Coucher"); g.putEnumerated(c("GrdF"), c("GrdF"), c("CstS")); g.putDouble(c("Intr"), 4096);
var cl = new ActionList();
function stop(col, loc){ var x = new ActionDescriptor(); x.putObject(c("Clr "), c("RGBC"), col); x.putEnumerated(c("Type"), c("Clry"), c("UsrS")); x.putInteger(c("Lctn"), loc); x.putInteger(c("Mdpn"), 50); cl.putObject(c("Clrt"), x); }
stop(rgb(255,196,128), 0); stop(rgb(240,132,80), 1650); stop(rgb(128,94,146), 2900); stop(rgb(38,52,104), 4096);
g.putList(c("Clrs"), cl);
var tl = new ActionList();
function t(o, loc){ var x = new ActionDescriptor(); x.putUnitDouble(c("Opct"), c("#Prc"), o); x.putInteger(c("Lctn"), loc); x.putInteger(c("Mdpn"), 50); tl.putObject(c("TrnS"), x); }
t(100, 0); t(100, 4096); g.putList(c("Trns"), tl);
var gr = new ActionDescriptor(); gr.putEnumerated(c("Type"), c("GrdT"), c("Lnr ")); gr.putUnitDouble(c("Angl"), c("#Ang"), 90); gr.putObject(c("Grad"), c("Grdn"), g);
var d2 = new ActionDescriptor(); var r = new ActionReference(); r.putClass(s("contentLayer")); d2.putReference(c("null"), r);
var l = new ActionDescriptor(); l.putObject(c("Type"), s("gradientLayer"), gr);
d2.putObject(c("Usng"), s("contentLayer"), l); executeAction(c("Mk  "), d2, DialogModes.NO); d.activeLayer.name = "Ciel du soir"; voir(600);
journal("ciel ok");
