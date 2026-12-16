#include "commun.jsxinc"
// /soir : passe la photo en fin de journée avec 4 calques de réglage et de teinte modifiables (aucun pixel touché).
var d = doc();
d.activeLayer = d.layers[0];
var b = new ActionDescriptor(); b.putInteger(c("Brgh"), -28); b.putInteger(c("Cntr"), 18); b.putBoolean(s("useLegacy"), false);
reglage("Soir · luminosité", c("BrgC"), b); voir();
var cb = new ActionDescriptor();
function trio(a, x, y, z){ var l = new ActionList(); l.putInteger(x); l.putInteger(y); l.putInteger(z); cb.putList(c(a), l); }
trio("ShdL", -12, 0, 18); trio("MdtL", 18, 0, -22); trio("HghL", 22, 4, -26); cb.putBoolean(c("PrsL"), true);
reglage("Soir · balance chaude", c("ClrB"), cb); voir();
aplat("Soir · teinte orangée", rgb(236,128,40), BlendMode.SOFTLIGHT, 35); voir();
var v = new ActionDescriptor(); v.putInteger(s("vibrance"), 35); v.putInteger(c("Strt"), 5);
reglage("Soir · vibrance", s("vibrance"), v); voir();
journal("soir ok");
