import React, { useState, useEffect } from "react";
import { harcamaOlustur, kategoriSecenekleri } from "../Interfaces/HarcamaInterface";
import HarcamaFormu from "../Components/HarcamaFormu";
import HarcamaListesi from "../Components/HarcamaListesi";
import KategoriFiltresu from "../Components/KategoriFiltresu";

function AnaSayfa() {
  const [harcamalar, setHarcamalar] = useState([]);
  const [duzenlenecek, setDuzenlenecek] = useState(null);
  const [seciliKategori, setSeciliKategori] = useState("hepsi");

  // Sayfa yuklendiginde localStorage'dan verileri al
  useEffect(() => {
    try {
      const kayitliVeri = localStorage.getItem("harcamalar");
      if (kayitliVeri) {
        const pars = JSON.parse(kayitliVeri);
        setHarcamalar(pars);
      }
    } catch (hata) {
      console.log("localStorage okuma hatası:", hata);
    }
  }, []);

  // Harcamalar degistiginde localStorage'a kaydet
  useEffect(() => {
    localStorage.setItem("harcamalar", JSON.stringify(harcamalar));
  }, [harcamalar]);

  // CRUD: Yeni harcama ekle
  const harcamaEkle = (baslik, tutar, kategori) => {
    const yeniHarcama = harcamaOlustur(baslik, tutar, kategori);
    setHarcamalar([yeniHarcama, ...harcamalar]);
  };

  // CRUD: Harcama guncelle
  const harcamaGuncelle = (guncellenmis) => {
    const yeniListe = harcamalar.map((h) =>
      h.id === guncellenmis.id ? guncellenmis : h
    );
    setHarcamalar(yeniListe);
    setDuzenlenecek(null);
  };

  // CRUD: Harcama sil
  const harcamaSil = (id) => {
    if (window.confirm("Bu harcamayı silmek istediğinize emin misiniz?")) {
      const yeniListe = harcamalar.filter((h) => h.id !== id);
      setHarcamalar(yeniListe);
    }
  };

  // Duzenleme modunu ac
  const duzenlemeBaslat = (harcama) => {
    setDuzenlenecek(harcama);
    // Sayfanin en ustune scroll yap ki form gorunsun
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Duzenlemeyi iptal et
  const duzenlemeIptal = () => {
    setDuzenlenecek(null);
  };

  // Filtrelenmis harcamalari hesapla
  const filtrelenmisHarcamalar =
    seciliKategori === "hepsi"
      ? harcamalar
      : harcamalar.filter((h) => h.kategori === seciliKategori);

  // Toplam tutar hesapla
  const toplamTutar = harcamalar.reduce((toplam, h) => toplam + h.tutar, 0);

  // Kategori bazli toplam
  const kategoriBazliToplam = kategoriSecenekleri.map((kat) => {
    const katToplam = harcamalar
      .filter((h) => h.kategori === kat.deger)
      .reduce((t, h) => t + h.tutar, 0);
    return { ...kat, toplam: katToplam };
  });

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Baslik */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <h1 className="text-xl font-bold text-slate-800">
            💰 Harcama Takipçisi
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Günlük harcamalarını takip et, bütçeni kontrol altına al
          </p>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-5 space-y-5">
        {/* Toplam Ozet Karti */}
        <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-xl p-5 text-white shadow-sm">
          <p className="text-emerald-100 text-sm font-medium">
            Toplam Harcama
          </p>
          <p className="text-3xl font-bold mt-1">
            ₺{toplamTutar.toFixed(2)}
          </p>
          <p className="text-emerald-200 text-xs mt-2">
            {harcamalar.length} harcama kayıtlı
          </p>
        </div>

        {/* Kategori Bazli Ozet */}
        {harcamalar.length > 0 && (
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {kategoriBazliToplam.map(
              (kat) =>
                kat.toplam > 0 && (
                  <div
                    key={kat.deger}
                    className={`rounded-lg border p-2.5 text-center ${kat.renk}`}
                  >
                    <div className="text-lg">{kat.ikon}</div>
                    <div className="text-xs font-medium mt-0.5">
                      {kat.etiket}
                    </div>
                    <div className="text-xs font-bold mt-0.5">
                      ₺{kat.toplam.toFixed(0)}
                    </div>
                  </div>
                )
            )}
          </div>
        )}

        {/* Harcama Ekleme / Duzenleme Formu */}
        <HarcamaFormu
          harcamaEkle={harcamaEkle}
          duzenlenecek={duzenlenecek}
          harcamaGuncelle={harcamaGuncelle}
          iptal={duzenlemeIptal}
        />

        {/* Filtre ve Liste Baslik */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-semibold text-slate-700">
              Harcamalar
            </h2>
            <span className="text-xs text-slate-400">
              {filtrelenmisHarcamalar.length} kayıt
            </span>
          </div>

          {/* Kategori Filtresi */}
          {harcamalar.length > 0 && (
            <div className="mb-3">
              <KategoriFiltresu
                seciliKategori={seciliKategori}
                kategoriDegistir={setSeciliKategori}
              />
            </div>
          )}

          {/* Harcama Listesi */}
          <HarcamaListesi
            harcamalar={filtrelenmisHarcamalar}
            silmeIslemi={harcamaSil}
            duzenlemeIslemi={duzenlemeBaslat}
          />
        </div>

        {/* Tum verileri temizle butonu */}
        {harcamalar.length > 0 && (
          <div className="text-center pt-2 pb-6">
            <button
              onClick={() => {
                if (
                  window.confirm(
                    "Tüm harcama verilerini silmek istediğinize emin misiniz? Bu işlem geri alınamaz."
                  )
                ) {
                  setHarcamalar([]);
                  setSeciliKategori("hepsi");
                }
              }}
              className="text-xs text-slate-400 hover:text-red-500 transition-colors underline"
            >
              Tüm Verileri Temizle
            </button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white mt-8">
        <div className="max-w-2xl mx-auto px-4 py-3 text-center">
          <p className="text-xs text-slate-400">
            React & Tailwind CSS ile geliştirildi • Veriler tarayıcıda saklanır
          </p>
        </div>
      </footer>
    </div>
  );
}

export default AnaSayfa;
