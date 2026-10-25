// ===== EDIT THESE =====
var RSVP_URL = "";                              // phase 2: paste your Google Form link between the quotes
var WEDDING = "2027-05-08T17:00:00+02:00";      // ceremony start (Slovakia, summer time)
// ======================

var TEXT = {
  hu: {
    l1: "Örömmel értesítjük, hogy", l2: "2027. május 8-án", l3: "örök hűséget fogadunk egymásnak",
    l4: "a Kisudvarnoki faluházán,", l5: "délután 5 órakor.",
    t1: "Egymásra találtunk", t2: "és most együtt folytatjuk.",
    cdTitle: "Ennyi van hátra az esküvőig", days: "nap", hours: "óra", mins: "perc",
    infoTitle: "További információk", infoText: "A program, az útvonal és a szállás részletei hamarosan itt lesznek.",
    rsvpTitle: "Visszajelzés", rsvpSoon: "A visszajelzéssel kapcsolatos információk hamarosan érkeznek.", rsvpBtn: "Válasz a meghívóra"
  },
  en: {
    l1: "We are delighted to announce that", l2: "on May 8, 2027,", l3: "we will say “I do”",
    l4: "at the village hall in Kisudvarnok", l5: "at 5:00 PM.",
    t1: "We found each other,", t2: "and now we continue our journey together.",
    cdTitle: "Time until we say “I do”", days: "days", hours: "hours", mins: "minutes",
    infoTitle: "More information", infoText: "The schedule, directions and accommodation details will appear here soon.",
    rsvpTitle: "RSVP", rsvpSoon: "RSVP details are coming soon.", rsvpBtn: "Reply to the invitation"
  },
  da: {
    l1: "Det glæder os at kunne fortælle, at", l2: "den 8. maj 2027", l3: "siger vi ja til hinanden",
    l4: "i forsamlingshuset i Kisudvarnok", l5: "kl. 17.00.",
    t1: "Vi har fundet hinanden,", t2: "og nu fortsætter vi rejsen sammen.",
    cdTitle: "Tid til vi siger ja", days: "dage", hours: "timer", mins: "minutter",
    infoTitle: "Mere information", infoText: "Program, vejvisning og overnatning bliver tilføjet her snart.",
    rsvpTitle: "Svar", rsvpSoon: "Information om svar kommer snart.", rsvpBtn: "Svar på invitationen"
  }
};

function pickLang() {
  var saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  if (saved && TEXT[saved]) return saved;
  var nav = (navigator.language || "en").slice(0, 2).toLowerCase();
  return TEXT[nav] ? nav : "en";
}

function setLang(lang) {
  var t = TEXT[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    if (t[el.dataset.i18n] !== undefined) el.textContent = t[el.dataset.i18n];
  });
  var hasRsvp = RSVP_URL !== "";
  document.getElementById("rsvpBtn").hidden = !hasRsvp;
  document.getElementById("rsvpSoon").hidden = hasRsvp;
  if (hasRsvp) document.getElementById("rsvpBtn").href = RSVP_URL;
  document.querySelectorAll(".langs button").forEach(function (b) {
    b.setAttribute("aria-pressed", b.dataset.lang === lang ? "true" : "false");
  });
  try { localStorage.setItem("lang", lang); } catch (e) {}
}

function tick() {
  var diff = new Date(WEDDING).getTime() - Date.now();
  var box = document.getElementById("countdown");
  if (isNaN(diff) || diff <= 0) { box.hidden = true; return; }
  var mins = Math.floor(diff / 60000);
  document.getElementById("cdDays").textContent = Math.floor(mins / 1440);
  document.getElementById("cdHours").textContent = Math.floor((mins % 1440) / 60);
  document.getElementById("cdMins").textContent = mins % 60;
}

document.querySelectorAll(".langs button").forEach(function (b) {
  b.addEventListener("click", function () { setLang(b.dataset.lang); });
});
setLang(pickLang());
tick();
setInterval(tick, 30000);
