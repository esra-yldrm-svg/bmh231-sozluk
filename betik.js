// BMH231 Kavram Sözlüğü – Esra Yıldırım

let kavramlar = [];

const durumYazisi = document.querySelector("#durum");

async function kavramlariYukle() {
  try {
    const yanit = await fetch("kavramlar.json");
    if (!yanit.ok) throw new Error("HTTP " + yanit.status);
    kavramlar = await yanit.json();

    console.log(kavramlar);
    durumYazisi.textContent = kavramlar.length + " kavram yüklendi";
  } catch (hata) {
    console.error(hata);
    durumYazisi.textContent = "Kavramlar yüklenemedi (" + hata.message + "). Sayfayı yenilemeyi deneyin.";
    durumYazisi.classList.add("hata");
  }
}

kavramlariYukle();
