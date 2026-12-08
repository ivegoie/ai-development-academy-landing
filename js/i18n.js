/* Jezici: hrvatski (izvorni tekst u index.html), bosanski i srpski.
   Stranica je napisana na hrvatskom; za bs/sr skripta mijenja riječi i fraze ispod.
   Kad dodaš novi tekst s riječju koja se razlikuje, dodaj je u rječnik.

   Kako se bira jezik:
   1. ?lang=hr|bs|sr u linku (npr. za oglase po državama), pamti se
   2. ručni odabir u podnožju (isti ?lang= link)
   3. jezik preglednika
   4. vremenska zona uređaja (Sarajevo, Beograd, Podgorica...)
   5. inače hrvatski */
(function () {
  var SUP = ['hr', 'bs', 'sr'];

  function pick() {
    var q = new URLSearchParams(location.search).get('lang');
    if (SUP.indexOf(q) > -1) { try { localStorage.setItem('lang', q); } catch (e) {} return q; }
    try { var saved = localStorage.getItem('lang'); if (SUP.indexOf(saved) > -1) return saved; } catch (e) {}
    var langs = navigator.languages || [navigator.language || ''];
    for (var i = 0; i < langs.length; i++) {
      var c = String(langs[i]).toLowerCase().split('-')[0];
      if (SUP.indexOf(c) > -1) return c;
      if (c === 'cnr' || c === 'me') return 'bs'; // crnogorski: ijekavica, najbliže bosanskom
    }
    var tz = '';
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) {}
    return { 'Europe/Sarajevo': 'bs', 'Europe/Podgorica': 'bs', 'Europe/Belgrade': 'sr', 'Europe/Skopje': 'sr' }[tz] || 'hr';
  }

  /* ---------- Rječnik: zajedničko za bosanski i srpski ---------- */
  var BS_SR_PHRASES = [
    ['gumb koji', 'dugme koje'],
    ['profesionalna razina', 'profesionalni nivo'],
    ['ovisi o opsegu', 'zavisi od obima'],
    // "što" postaje "šta" samo u pitanjima; odnosno "što" (nešto što, ono što) ostaje
    ['znaš što', 'znaš šta'], ['zna što', 'zna šta'], ['što aplikacija', 'šta aplikacija'],
    ['što se događa', 'šta se događa'], ['što ako', 'šta ako'], ['za što', 'za šta'], ['točno što', 'tačno šta'], ['što ćeš', 'šta ćeš'], ['pogledaj što', 'pogledaj šta']
  ];
  var BS_SR_WORDS = {
    tko: 'ko', netko: 'neko', nitko: 'niko', 'točno': 'tačno', 'uopće': 'uopšte', kupnje: 'kupovine',
    'tisuće': 'hiljade', kava: 'kafa', kavu: 'kafu',
    sustav: 'sistem', sustava: 'sistema', sustave: 'sisteme', sustavu: 'sistemu',
    projekt: 'projekat', uvjet: 'uslov', uvjeti: 'uslovi', privola: 'saglasnost', kupnja: 'kupovina',
    dobivam: 'dobijam', 'dobivaš': 'dobijaš', dobivaju: 'dobijaju', dobivati: 'dobijati',
    kontrolirati: 'kontrolisati', 'kontroliraš': 'kontrolišeš', rezervira: 'rezerviše', rezervirao: 'rezervisao', tutoriale: 'tutorijale', tutoriala: 'tutorijala',
    rezerviraju: 'rezervišu', 'riskiraš': 'rizikuješ', razini: 'nivou', 'računalo': 'računar', 'računala': 'računara',
    'siječnja': 'januara', 'veljače': 'februara', 'ožujka': 'marta', travnja: 'aprila', svibnja: 'maja', lipnja: 'juna',
    srpnja: 'jula', rujna: 'septembra', listopada: 'oktobra', studenoga: 'novembra', prosinca: 'decembra'
  };

  /* ---------- Samo bosanski ---------- */
  var BS = {
    phrases: [['ovaj tjedan', 'ove sedmice'], ['s Googlea', 'sa Googlea']],
    words: { kolovoza: 'augusta', posjetitelj: 'posjetilac' }
  };

  /* ---------- Samo srpski (ekavica i srpske riječi) ---------- */
  var SR = {
    phrases: [
      ['ovaj tjedan', 'ove nedelje'], ['s Googlea', 'sa Gugla'], ['tvojoj domeni', 'tvom domenu'], ['vrijedi do', 'važi do'],
      ['što ti obećavam', 'šta ti obećavam'], ['je li', 'da li je'], ['dobivam li', 'da li dobijam'], ['trebam li', 'da li treba'], ['hoćeš li', 'da li ćeš'], ['mogu li', 'da li mogu']
    ],
    words: {
      kolovoza: 'avgusta', posjetitelj: 'posetilac', eura: 'evra', certifikat: 'sertifikat', certifikata: 'sertifikata',
      domena: 'domen', mobitel: 'telefon', prometa: 'saobraćaja', 'događa': 'dešava',
      ujutro: 'ujutru', poslan: 'poslat', 'korištenja': 'korišćenja', klijentica: 'klijentkinja',
      cijeli: 'ceo', cijena: 'cena', cijene: 'cene', cijenu: 'cenu', gdje: 'gde', izmjene: 'izmene', izmjenu: 'izmenu',
      lijepo: 'lepo', mijenjaju: 'menjaju', 'mjesečno': 'mesečno', ovdje: 'ovde', podsjetnik: 'podsetnik',
      posjeta: 'poseta', posjetama: 'posetama', posjete: 'posete', prije: 'pre', primjer: 'primer', primjeri: 'primeri',
      promijene: 'promene', promijeni: 'promeni', prosjek: 'prosek', 'provjeravaš': 'proveravaš', provjere: 'provere',
      provjeri: 'proveri', provjeriti: 'proveriti', 'provjeriš': 'proveriš', razumije: 'razume', razumijevanje: 'razumevanje', 'razumiješ': 'razumeš',
      'sljedeći': 'sledeći', uvjerio: 'uverio', umjesto: 'umesto', uvijek: 'uvek', 'vježbu': 'vežbu', 'vještina': 'veština',
      'vještinu': 'veštinu', vrijedi: 'vredi', vrijede: 'vrede', vrijednost: 'vrednost',
      mjesec: 'mesec', htio: 'hteo', mjestu: 'mestu', unaprijed: 'unapred', razumjeti: 'razumeti',
      vidjeti: 'videti', dio: 'deo', dijelove: 'delove', zastarijeva: 'zastareva', zastarijevaju: 'zastarevaju', mijenjam: 'menjam', dvije: 'dve', mjeseci: 'meseci', ponedjeljak: 'ponedeljak'
    }
  };

  var lang = pick();
  document.documentElement.lang = lang;

  function keepCase(src, out) {
    if (src.length > 1 && src === src.toUpperCase()) return out.toUpperCase();
    return src[0] !== src[0].toLowerCase() ? out[0].toUpperCase() + out.slice(1) : out;
  }

  var tr = function (s) { return s; };
  if (lang !== 'hr') {
    var extra = lang === 'sr' ? SR : BS;
    var words = {}, k;
    for (k in BS_SR_WORDS) words[k] = BS_SR_WORDS[k];
    for (k in extra.words) words[k] = extra.words[k];
    // fraze prije riječi; granice riječi ručno jer \b ne poznaje č, ć, š...
    var phrases = BS_SR_PHRASES.concat(extra.phrases).map(function (p) {
      return [new RegExp('(^|[^\\p{L}])(' + p[0] + ')(?![\\p{L}])', 'giu'), p[1]];
    });
    tr = function (s) {
      phrases.forEach(function (p) {
        s = s.replace(p[0], function (m, pre, hit) { return pre + keepCase(hit, p[1]); });
      });
      return s.replace(/\p{L}+/gu, function (w) {
        var out = words[w.toLowerCase()];
        return out ? keepCase(w, out) : w;
      });
    };

    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n;
    while ((n = walker.nextNode())) {
      if (n.parentNode.nodeName !== 'SCRIPT' && n.parentNode.nodeName !== 'STYLE') n.nodeValue = tr(n.nodeValue);
    }
    document.querySelectorAll('[alt],[aria-label]').forEach(function (el) {
      ['alt', 'aria-label'].forEach(function (a) { if (el.hasAttribute(a)) el.setAttribute(a, tr(el.getAttribute(a))); });
    });
    document.title = tr(document.title);
  }

  document.querySelectorAll('[data-lang]').forEach(function (a) {
    if (a.dataset.lang === lang) a.setAttribute('aria-current', 'true');
  });

  window.tr = tr; // main.js prevodi datume i obavijesti koje sam upisuje
})();
