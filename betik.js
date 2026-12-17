
let kavramlar = [];
let seciliHafta = "tumu";
let veriYuklendi = false;

const kartlar = document.getElementById("kartlar");
const durum = document.getElementById("durum");
const arama = document.getElementById("arama");
const dugmeler = document.querySelectorAll(".dugmeler button");

function kartlariCiz(liste) {
    kartlar.textContent = "";

    liste.forEach(function (kavram) {
        const kart = document.createElement("article");
        kart.className = "kart";

        const baslik = document.createElement("h2");
        baslik.textContent = kavram.terim;

        const ingilizce = document.createElement("p");
        ingilizce.className = "ingilizce";
        ingilizce.textContent = kavram.ingilizce;

        const hafta = document.createElement("p");
        hafta.className = "etiket";
        hafta.textContent = "Hafta " + kavram.hafta;

        const tanim = document.createElement("p");
        tanim.textContent = kavram.tanim;

        const ornek = document.createElement("p");
        ornek.className = "ornek";

        const ornekBaslik = document.createElement("strong");
        ornekBaslik.textContent = "Örnek: ";

        const ornekMetni = document.createElement("span");
        ornekMetni.textContent = kavram.ornek;

        ornek.append(ornekBaslik, ornekMetni);

        kart.append(baslik, ingilizce, hafta, tanim, ornek);
        kartlar.append(kart);
    });
}

function filtrele() {
    if (!veriYuklendi) {
        return;
    }

    const aranan = arama.value.trim().toLocaleLowerCase("tr");

    const sonuc = kavramlar.filter(function (kavram) {
        const terim = kavram.terim.toLocaleLowerCase("tr");
        const tanim = kavram.tanim.toLocaleLowerCase("tr");

        const aramaUygun = terim.includes(aranan) || tanim.includes(aranan);
        const haftaUygun = seciliHafta === "tumu" || kavram.hafta === Number(seciliHafta);

        return aramaUygun && haftaUygun;
    });

    kartlariCiz(sonuc);

    if (sonuc.length === 0) {
        durum.textContent = "Aramanıza uygun kavram yok.";
    } else {
        durum.textContent = sonuc.length + " kavram gösteriliyor";
    }
}

arama.addEventListener("input", filtrele);

dugmeler.forEach(function (dugme) {
    dugme.addEventListener("click", function () {
        seciliHafta = dugme.dataset.hafta;

        dugmeler.forEach(function (digerDugme) {
            digerDugme.classList.remove("aktif");
            digerDugme.setAttribute("aria-pressed", "false");
        });

        dugme.classList.add("aktif");
        dugme.setAttribute("aria-pressed", "true");

        filtrele();
    });
});

async function kavramlariYukle() {
    durum.textContent = "Kavramlar yükleniyor...";

    try {
        const yanit = await fetch("kavramlar.json");

        if (!yanit.ok) {
            throw new Error("HTTP " + yanit.status);
        }

        kavramlar = await yanit.json();
        veriYuklendi = true;
        filtrele();

    } catch (hata) {
        veriYuklendi = false;
        console.error(hata);
        durum.textContent = "Kavramlar yüklenirken bir hata oluştu.";
    }
}

kavramlariYukle();
