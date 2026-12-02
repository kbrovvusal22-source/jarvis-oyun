var yedekSorular = [
  { s: "Güneş sistemindeki en büyük gezegen hangisidir?", a: ["Satürn", "Jüpiter", "Neptün", "Uranüs"], d: 1 },
  { s: "İstiklal Marşı bestecisi kimdir?", a: ["Osman Zeki Üngör", "Mehmet Akif Ersoy", "Cemal Reşit Rey", "Münir Nurettin Selçuk"], d: 0 }
];
function decodeHtml(h) { var t = document.createElement("textarea"); t.innerHTML = h; return t.value; }
async function cevirTr(m) {
  try {
    var r = await fetch("https://api.mymemory.translated.net/get?q=" + encodeURIComponent(m) + "&langpair=en|tr");
    var j = await r.json();
    if (j && j.responseData && j.responseData.translatedText) return decodeHtml(j.responseData.translatedText);
  } catch (e) {}
  return m;
}
async function canliSorulariGetir() {
  document.getElementById("soru").innerText = "JARVIS Türkçe soruları hazırlıyor...";
  document.getElementById("siklar").innerHTML = "";
  try {
    var res = await fetch("https://opentdb.com/api.php?amount=10&type=multiple");
    var data = await res.json();
    if (data.response_code === 0) {
      var liste = [];
      for (var i = 0; i < data.results.length; i++) {
        var it = data.results[i];
        var sTr = await cevirTr(decodeHtml(it.question));
        var dTr = await cevirTr(decodeHtml(it.correct_answer));
        var yTr = [];
        for (var k = 0; k < it.incorrect_answers.length; k++) yTr.push(await cevirTr(decodeHtml(it.incorrect_answers[k])));
        var sik = yTr.concat([dTr]).sort(function() { return 0.5 - Math.random(); });
        liste.push({ s: sTr, a: sik, d: sik.indexOf(dTr) });
      }
      return liste;
    }
  } catch (e) {}
  return yedekSorular;
}