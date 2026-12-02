var yedekSorular = [
  { s: "Gunes sistemindeki en buyuk gezegen hangisidir?", a: ["Saturn", "Jupiter", "Neptun", "Uranus"], d: 1 },
  { s: "Istiklal Marsi bestecisi kimdir?", a: ["Osman Zeki Ungor", "Mehmet Akif Ersoy", "Cemal Resit Rey", "Munir Nurettin Selcuk"], d: 0 },
  { s: "Periyodik tabloda Au simgesi hangi elementtir?", a: ["Gumus", "Bakir", "Altin", "Aluminyum"], d: 2 },
  { s: "Turkiye yuzolcumu en buyuk golu hangisidir?", a: ["Tuz Golu", "Beysehir Golu", "Egirdir Golu", "Van Golu"], d: 3 },
  { s: "Kizil Gezegen olarak bilinen gezegen hangisidir?", a: ["Venus", "Mars", "Merkur", "Jupiter"], d: 1 },
  { s: "Isik hizi saniyede yaklasik kac kilometredir?", a: ["150.000 km", "300.000 km", "500.000 km", "1.000.000 km"], d: 1 },
  { s: "Mona Lisa tablosu hangi muzededir?", a: ["British Museum", "Prado Muzesi", "Louvre Muzesi", "Vatikan Muzesi"], d: 2 },
  { s: "Insan vucudundaki en sert madde nedir?", a: ["Uyluk kemigi", "Dis minesi", "Kafatasi", "Tirnak"], d: 1 },
  { s: "Python dilinin yaraticisi kimdir?", a: ["Guido van Rossum", "Linus Torvalds", "James Gosling", "Dennis Ritchie"], d: 0 },
  { s: "Hangisi yenilenebilir enerji kaynagi degildir?", a: ["Gunes", "Ruzgar", "Dogalgaz", "Jeotermal"], d: 2 }
];

function decodeHtml(html) {
  var txt = document.createElement("textarea");
  txt.innerHTML = html;
  return txt.value;
}

async function cevirTr(metin) {
  try {
    var r = await fetch("https://translate://translate_a/single?client=gtx&sl=en&tl=tr&dt=t&q=" + encodeURIComponent(metin));
    var j = await r.json();
    return j[0].map(function(x) { return x[0]; }).join("");
  } catch (e) { return metin; }
}

async function canliSorulariGetir() {
  document.getElementById("soru").innerText = "JARVIS veritabanindan yeni sorular cekiliyor...";
  document.getElementById("siklar").innerHTML = "";
  try {
    var res = await fetch("https://opentdb.com/api.php?amount=10&type=multiple");
    var data = await res.json();
    if (data.response_code === 0 && data.results.length > 0) {
      var yeniListe = [];
      for (var i = 0; i < data.results.length; i++) {
        var item = data.results[i];
        var soruTr = await cevirTr(decodeHtml(item.question));
        var dogruTr = await cevirTr(decodeHtml(item.correct_answer));
        var yanlisTr = [];
        for (var k = 0; k < item.incorrect_answers.length; k++) {
          yanlisTr.push(await cevirTr(decodeHtml(item.incorrect_answers[k])));
        }
        var siklar = yanlisTr.concat([dogruTr]).sort(function() { return 0.5 - Math.random(); });
        yeniListe.push({ s: soruTr, a: siklar, d: siklar.indexOf(dogruTr) });
      }
      return yeniListe;
    }
  } catch (e) {}
  return yedekSorular.slice().sort(function() { return 0.5 - Math.random(); });
}
