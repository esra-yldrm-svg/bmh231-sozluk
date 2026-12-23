// BMH231 Kavram Sözlüğü – Esra Yıldırım

let kavramlar = [];
let seciliHafta = "hepsi";

const kartlarKutusu = document.querySelector("#kartlar");
const durumYazisi = document.querySelector("#durum");
const aramaKutusu = document.querySelector("#arama-kutusu");
const haftaDugmeleri = document.querySelector(".hafta-dugmeleri");
const temaDugmesi = document.querySelector("#tema-dugmesi");

async function kavramlariYukle() {
  try {
    const yanit = await fetch("kavramlar.json");
    if (!yanit.ok) throw new Error("HTTP " + yanit.status);
    kavramlar = await yanit.json();

    haftaDugmeleriniOlustur();
    listeyiGuncelle();
  } catch (hata) {
    console.error(hata);
    durumYazisi.textContent = "Kavramlar yüklenemedi (" + hata.message + "). Sayfayı yenilemeyi deneyin.";
    durumYazisi.classList.add("hata");
  }
}

// düğmeleri elle yazmak yerine json'da hangi haftalar varsa onları ekliyorum
function haftaDugmeleriniOlustur() {
  const haftalar = [];
  for (const k of kavramlar) {
    if (!haftalar.includes(k.hafta)) haftalar.push(k.hafta);
  }
  haftalar.sort((a, b) => a - b);

  for (const h of haftalar) {
    const dugme = document.createElement("button");
    dugme.type = "button";
    dugme.dataset.hafta = h;
    dugme.setAttribute("aria-pressed", "false");
    dugme.textContent = "Hafta " + h;
    haftaDugmeleri.appendChild(dugme);
  }
}

// Ödev 4'teki kart yapısının aynısını JavaScript ile oluşturuyorum
function kartOlustur(kavram) {
  const kart = document.createElement("article");
  kart.className = "kart";

  const baslik = document.createElement("h3");
  baslik.textContent = kavram.terim + " ";

  const ingilizce = document.createElement("span");
  ingilizce.className = "ingilizce";
  ingilizce.textContent = kavram.ingilizce;
  baslik.appendChild(ingilizce);

  const etiket = document.createElement("p");
  etiket.className = "etiket";
  etiket.textContent = "Hafta " + kavram.hafta;

  const tanim = document.createElement("p");
  tanim.textContent = kavram.tanim;

  const ornek = document.createElement("p");
  ornek.className = "ornek";
  const ornekBaslik = document.createElement("strong");
  ornekBaslik.textContent = "Örnek: ";
  ornek.append(ornekBaslik, kavram.ornek);

  kart.append(baslik, etiket, tanim, ornek);
  return kart;
}

function kartlariCiz(liste) {
  kartlarKutusu.innerHTML = "";

  if (liste.length === 0) {
    durumYazisi.textContent = "Aramanıza uygun kavram yok.";
    return;
  }

  for (const kavram of liste) {
    kartlarKutusu.appendChild(kartOlustur(kavram));
  }

  durumYazisi.textContent = liste.length + " kavram gösteriliyor";
}

// arama ve hafta süzgeci birlikte burada uygulanıyor
// arama terimde ve tanımda yapılıyor, "tr" yazınca İ ile i eşleşiyor
function listeyiGuncelle() {
  const aranan = aramaKutusu.value.trim().toLocaleLowerCase("tr");

  const sonuc = kavramlar.filter((k) => {
    const haftaUyuyor = seciliHafta === "hepsi" || String(k.hafta) === seciliHafta;
    const terim = k.terim.toLocaleLowerCase("tr");
    const tanim = k.tanim.toLocaleLowerCase("tr");
    const aramaUyuyor = terim.includes(aranan) || tanim.includes(aranan);
    return haftaUyuyor && aramaUyuyor;
  });

  kartlariCiz(sonuc);
}

aramaKutusu.addEventListener("input", listeyiGuncelle);

// her düğmeye ayrı dinleyici yerine kapsayıcıya bir tane ekledim
haftaDugmeleri.addEventListener("click", (olay) => {
  const dugme = olay.target.closest("button");
  if (!dugme) return;

  for (const d of haftaDugmeleri.querySelectorAll("button")) {
    d.classList.remove("secili");
    d.setAttribute("aria-pressed", "false");
  }
  dugme.classList.add("secili");
  dugme.setAttribute("aria-pressed", "true");

  seciliHafta = dugme.dataset.hafta;
  listeyiGuncelle();
});

// ek özellik: açık/koyu tema
temaDugmesi.addEventListener("click", () => {
  document.body.classList.toggle("koyu");

  if (document.body.classList.contains("koyu")) {
    temaDugmesi.textContent = "☀️ Açık tema";
  } else {
    temaDugmesi.textContent = "🌙 Koyu tema";
  }
});

kavramlariYukle();
