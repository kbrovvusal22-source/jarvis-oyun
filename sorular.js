var yedekSorular = [
  { s: "Güneş sistemindeki en büyük gezegen hangisidir?", a: ["Satürn", "Jüpiter", "Neptün", "Uranüs"], d: 1 },
  { s: "İstiklal Marşı bestecisi kimdir?", a: ["Osman Zeki Üngör", "Mehmet Akif Ersoy", "Cemal Reşit Rey", "Münir Nurettin Selçuk"], d: 0 },
  { s: "Periyodik tabloda Au simgesi hangi elementtir?", a: ["Gümüş", "Bakır", "Altın", "Alüminyum"], d: 2 },
  { s: "Türkiye yüzölçümü en büyük gölü hangisidir?", a: ["Tuz Gölü", "Beyşehir Gölü", "Eğirdir Gölü", "Van Gölü"], d: 3 },
  { s: "Kızıl Gezegen olarak bilinen gezegen hangisidir?", a: ["Venüs", "Mars", "Merkür", "Jüpiter"], d: 1 }
];

function decodeHtml(h) { var t = document.createElement("textarea"); t.innerHTML = h; return t.value; }

async function topluCevir(metinListesi) {
  var birlesik = metinListesi.join(" ||| ");
  try {
    var r = await fetch("https://lingva.ml" + encodeURIComponent(birlesik));
    var j = await r.json();
    if (j && j.translation) return j.translation.split("|||").map(function(x) { return x.trim(); });
  } catch (e) {}
  try {
    var r2 = await fetch("https://translated.net" + encodeURIComponent(birlesik.slice(0, 480)) + "&langpair=en|tr");
    var j2 = await r2.json();
    if (j2 && j2.responseData && j2.responseData.translatedText) {
      return decodeHtml(j2.responseData.translatedText).split("|||").map(function(x) { return x.trim(); });
    }
  } catch (e) {}
  return metinListesi;
}

async function canliSorulariGetir() {
  document.getElementById("soru").innerText = "JARVIS Türkçe soruları hazırlıyor...";
  document.getElementById("siklar").innerHTML = "";
  try {
    var uDb = "https://" + "opentdb." + "com/api.php?amount=10&type=multiple";
    var res = await fetch(uDb);
    var data = await res.json();
    if (data.response_code === 0) {
      var liste = [];
      for (var i = 0; i < data.results.length; i++) {
        var it = data.results[i];
        var ham = [decodeHtml(it.question), decodeHtml(it.correct_answer), decodeHtml(it.incorrect_answers[0]), decodeHtml(it.incorrect_answers[1]), decodeHtml(it.incorrect_answers[2])];
        var tr = await topluCevir(ham);
        if (tr.length < 5) tr = ham;
        var dogruTr = tr[1];
        var sik = [tr[1], tr[2], tr[3], tr[4]].sort(function() { return 0.5 - Math.random(); });
        liste.push({ s: tr[0], a: sik, d: sik.indexOf(dogruTr) });
      }
      return liste;
    }
  } catch (e) {}
  return yedekSorular;
}
