var yedekSorular = [
  { s: "Güneş sistemindeki en büyük gezegen hangisidir?", a: ["Satürn", "Jüpiter", "Neptün", "Uranüs"], d: 1 },
  { s: "İstiklal Marşı bestecisi kimdir?", a: ["Osman Zeki Üngör", "Mehmet Akif Ersoy", "Cemal Reşit Rey", "Münir Nurettin Selçuk"], d: 0 },
  { s: "Periyodik tabloda Au simgesi hangi elementtir?", a: ["Gümüş", "Bakır", "Altın", "Alüminyum"], d: 2 },
  { s: "Türkiye yüzölçümü en büyük gölü hangisidir?", a: ["Tuz Gölü", "Beyşehir Gölü", "Eğirdir Gölü", "Van Gölü"], d: 3 },
  { s: "Kızıl Gezegen olarak bilinen gezegen hangisidir?", a: ["Venüs", "Mars", "Merkür", "Jüpiter"], d: 1 }
];

function decodeHtml(html) {
  var txt = document.createElement("textarea");
  txt.innerHTML = html;
  return txt.value;
}

async function cevirTr(metin) {
  try {
    var r1 = await fetch("https://translated.net" + encodeURIComponent(metin) + "&langpair=en|tr");
    var j1 = await r1.json();
    if (j1 && j1.responseData && j1.responseData.translatedText) {
      return decodeHtml(j1.responseData.translatedText);
    }
  } catch (e) {}
  return metin;
}

async function canliSorulariGetir() {
  document.getElementById("soru").innerText = "JARVIS veritabanından yeni Türkçe sorular hazırlanıyor...";
  document.getElementById("siklar").innerHTML = "";
  try {
    var res = await fetch("https://opentdb.com");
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
