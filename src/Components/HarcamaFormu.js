import React, { useState, useEffect } from "react";
import { kategoriSecenekleri } from "../Interfaces/HarcamaInterface";

function HarcamaFormu({ harcamaEkle, duzenlenecek, harcamaGuncelle, iptal }) {
  const [baslik, setBaslik] = useState("");
  const [tutar, setTutar] = useState("");
  const [kategori, setKategori] = useState("yemek");

  // Duzenleme modunda formu doldur
  useEffect(() => {
    if (duzenlenecek) {
      setBaslik(duzenlenecek.baslik);
      setTutar(duzenlenecek.tutar.toString());
      setKategori(duzenlenecek.kategori);
    }
  }, [duzenlenecek]);

  const formGonder = (e) => {
    e.preventDefault();

    if (baslik.trim() === "") {
      alert("Harcama açıklaması boş olamaz!");
      return;
    }

    if (!tutar || parseFloat(tutar) <= 0) {
      alert("Geçerli bir tutar giriniz!");
      return;
    }

    if (duzenlenecek) {
      harcamaGuncelle({
        ...duzenlenecek,
        baslik: baslik.trim(),
        tutar: parseFloat(tutar),
        kategori: kategori,
      });
    } else {
      harcamaEkle(baslik.trim(), tutar, kategori);
    }

    // Formu temizle
    setBaslik("");
    setTutar("");
    setKategori("yemek");
  };

  return (
    <form
      onSubmit={formGonder}
      className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 sm:p-6"
    >
      <h2 className="text-lg font-semibold text-slate-700 mb-4">
        {duzenlenecek ? "Harcamayı Düzenle" : "Yeni Harcama Ekle"}
      </h2>

      {/* Aciklama */}
      <div className="mb-3">
        <label className="block text-sm font-medium text-slate-600 mb-1">
          Açıklama <span className="text-red-400">*</span>
        </label>
        <input
          type="text"
          value={baslik}
          onChange={(e) => setBaslik(e.target.value)}
          placeholder="Nereye harcadın?"
          className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm"
        />
      </div>

      {/* Tutar */}
      <div className="mb-3">
        <label className="block text-sm font-medium text-slate-600 mb-1">
          Tutar (₺) <span className="text-red-400">*</span>
        </label>
        <input
          type="number"
          value={tutar}
          onChange={(e) => setTutar(e.target.value)}
          placeholder="0.00"
          min="0"
          step="0.01"
          className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm"
        />
      </div>

      {/* Kategori */}
      <div className="mb-5">
        <label className="block text-sm font-medium text-slate-600 mb-2">
          Kategori
        </label>
        <div className="grid grid-cols-3 gap-2">
          {kategoriSecenekleri.map((sec) => (
            <button
              key={sec.deger}
              type="button"
              onClick={() => setKategori(sec.deger)}
              className={`py-2 px-2 rounded-lg text-sm font-medium border transition-all text-center ${
                kategori === sec.deger
                  ? sec.renk + " ring-1 ring-current"
                  : "bg-white border-slate-200 text-slate-500 hover:bg-slate-50"
              }`}
            >
              {sec.ikon} {sec.etiket}
            </button>
          ))}
        </div>
      </div>

      {/* Butonlar */}
      <div className="flex gap-2">
        <button
          type="submit"
          className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 rounded-lg transition-colors text-sm"
        >
          {duzenlenecek ? "Güncelle" : "Harcama Ekle"}
        </button>

        {duzenlenecek && (
          <button
            type="button"
            onClick={iptal}
            className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 font-medium rounded-lg transition-colors text-sm"
          >
            İptal
          </button>
        )}
      </div>
    </form>
  );
}

export default HarcamaFormu;
