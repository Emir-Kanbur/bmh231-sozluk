
let kavramlar = [];

const kartlar = document.getElementById("kartlar");
const durum = document.getElementById("durum");

function kartlariCiz(liste) {
    kartlar.textContent = "";

    liste.forEach(function (kavram) {
        const kart = document.createElement("article");
        kart.className = "kart";

        const baslik = document.createElement("h2");
        baslik.textContent = kavram.terim;
        kart.appendChild(baslik);

        const ingilizce = document.createElement("p");
        ingilizce.className = "ingilizce";
        ingilizce.textContent = kavram.ingilizce;
        kart.appendChild(ingilizce);

        const hafta = document.createElement("p");
        hafta.className = "etiket";
        hafta.textContent = "Hafta " + kavram.hafta;
        kart.appendChild(hafta);

        const tanim = document.createElement("p");
        tanim.textContent = kavram.tanim;
        kart.appendChild(tanim);

        const ornek = document.createElement("p");
        ornek.className = "ornek";

        const ornekBaslik = document.createElement("strong");
        ornekBaslik.textContent = "Örnek: ";
        ornek.appendChild(ornekBaslik);

        const ornekMetni = document.createElement("span");
        ornekMetni.textContent = kavram.ornek;
        ornek.appendChild(ornekMetni);

        kart.appendChild(ornek);
        kartlar.appendChild(kart);
    });
}

async function kavramlariYukle() {
    durum.textContent = "Kavramlar yükleniyor...";

    try {
        const yanit = await fetch("kavramlar.json");

        if (!yanit.ok) {
            throw new Error("HTTP " + yanit.status);
        }

        kavramlar = await yanit.json();
        kartlariCiz(kavramlar);
        durum.textContent = "";

    } catch (hata) {
        console.error(hata);
        durum.textContent = "Kavramlar yüklenirken bir hata oluştu.";
    }
}

kavramlariYukle();
