import requests, json, random, time, html
from deep_translator import GoogleTranslator

translator = GoogleTranslator(source='en', target='tr')
yeni_sorular = []
headers = {"User-Agent": "Mozilla/5.0"}

print("1/2: The Trivia API'den sorular cekiliyor...")
try:
    u1 = "https://the-trivia-api.com" + "/v2/questions?limit=50"
    r1 = requests.get(u1, headers=headers, timeout=15).json()
    for item in r1:
        s_en = item["question"]["text"]
        d_en = item["correctAnswer"]
        y_en = item["incorrectAnswers"]
        if len(s_en) < 120 and len(y_en) == 3:
            yeni_sorular.append((s_en, d_en, y_en))
except Exception as e:
    print("Kaynak 1 uyari:", e)

print("2/2: OpenTDB'den sorular cekiliyor...")
try:
    u2 = "https://opentdb.com" + "/api.php?amount=50&type=multiple"
    r2 = requests.get(u2, headers=headers, timeout=15).json()
    for item in r2.get("results", []):
        s_en = html.unescape(item["question"])
        d_en = html.unescape(item["correct_answer"])
        y_en = [html.unescape(x) for x in item["incorrect_answers"]]
        if len(s_en) < 120 and len(y_en) == 3:
            yeni_sorular.append((s_en, d_en, y_en))
except Exception as e:
    print("Kaynak 2 uyari:", e)

print(f"Toplam {len(yeni_sorular)} ham soru bulundu. Turkceye cevriliyor...")
mevcut = []
try:
    with open("sorular.js", "r", encoding="utf-8") as f:
        icerik = f.read()
        bas = icerik.find("[")
        son = icerik.rfind("]") + 1
        if bas != -1 and son != 0:
            mevcut = json.loads(icerik[bas:son])
except:
    pass

def kategori_bul(metin):
    m = metin.lower()
    if any(k in m for k in ["gezegen", "element", "atom", "kimya", "fizik", "biyoloji", "hücre", "uzay", "güneş", "yıldız", "bilim", "teknoloji", "bilgisayar", "internet", "dna", "organ", "kemik", "vitamin"]):
        return "Bilim"
    if any(k in m for k in ["yılında", "savaş", "imparator", "osmanlı", "atatürk", "cumhuriyet", "tarih", "devrim", "padişah", "kral", "antik", "yüzyıl", "fetih", "antlaşma"]):
        return "Tarih"
    if any(k in m for k in ["başkent", "ülke", "nehir", "dağ", "göl", "deniz", "okyanus", "kıta", "ada", "şehir", "yüzölçümü", "nüfus", "coğrafya", "boğaz", "çöl"]):
        return "Coğrafya"
    if any(k in m for k in ["film", "şarkı", "roman", "yazar", "şair", "ressam", "tablo", "besteci", "müzik", "sinema", "kitap", "edebiyat", "oyuncu", "yönetmen", "sanat"]):
        return "Kültür & Sanat"
    return "Genel Kültür"

bilinen_sorular = {x["s"] for x in mevcut}
eklenen = 0

for s_en, d_en, y_en in yeni_sorular:
    try:
        metin = f"{s_en}\n{d_en}\n{y_en[0]}\n{y_en[1]}\n{y_en[2]}"
        ceviri = translator.translate(metin)
        parcalar = [p.strip() for p in ceviri.split("\n")]
        if len(parcalar) == 5 and parcalar[0] not in bilinen_sorular:
            dogru_tr = parcalar[1]
            siklar = [parcalar[1], parcalar[2], parcalar[3], parcalar[4]]
            random.shuffle(siklar)
            mevcut.append({"s": parcalar[0], "a": siklar, "d": siklar.index(dogru_tr), "k": kategori_bul(parcalar[0])})
            bilinen_sorular.add(parcalar[0])
            eklenen += 1
            if eklenen % 10 == 0:
                print(f"{eklenen} yeni soru cevrildi...")
        time.sleep(0.3)
    except:
        continue

if eklenen > 0:
    with open("sorular.js", "w", encoding="utf-8") as f:
        f.write("var havuz = " + json.dumps(mevcut, ensure_ascii=False, indent=2) + ";\n")

print(f"TAMAMLANDI! {eklenen} yeni soru eklendi. Toplam havuz: {len(mevcut)} soru.")
