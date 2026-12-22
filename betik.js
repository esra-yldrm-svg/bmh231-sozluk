// BMH231 Kavram Sözlüğü – Esra Yıldırım

let kavramlar = [];

const kartlarKutusu = document.querySelector("#kartlar");
const durumYazisi = document.querySelector("#durum");
const aramaKutusu = document.querySelector("#arama-kutusu");

async function kavramlariYukle() {
  try {
    const yanit = await fetch("kavramlar.json");
    if (!yanit.ok) throw new Error("HTTP " + yanit.status);
    kavramlar = await yanit.json();

    listeyiGuncelle();
  } catch (hata) {
    console.error(hata);
    durumYazisi.textContent = "Kavramlar yüklenemedi (" + hata.message + "). Sayfayı yenilemeyi deneyin.";
    durumYazisi.classList.add("hata");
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

// arama terimde ve tanımda yapılıyor, "tr" yazınca İ ile i eşleşiyor
function listeyiGuncelle() {
  const aranan = aramaKutusu.value.trim().toLocaleLowerCase("tr");

  const sonuc = kavramlar.filter((k) => {
    const terim = k.terim.toLocaleLowerCase("tr");
    const tanim = k.tanim.toLocaleLowerCase("tr");
    return terim.includes(aranan) || tanim.includes(aranan);
  });

  kartlariCiz(sonuc);
}

aramaKutusu.addEventListener("input", listeyiGuncelle);

kavramlariYukle();
