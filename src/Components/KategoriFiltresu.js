import React from "react";
import { kategoriSecenekleri } from "../Interfaces/HarcamaInterface";

function KategoriFiltresu({ seciliKategori, kategoriDegistir }) {
  return (
    <div className="flex flex-wrap gap-2">
      {/* Hepsi butonu */}
      <button
        onClick={() => kategoriDegistir("hepsi")}
        className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-all ${
          seciliKategori === "hepsi"
            ? "bg-slate-800 text-white border-slate-800"
            : "bg-white border-slate-200 text-slate-500 hover:bg-slate-50"
        }`}
      >
        Hepsi
      </button>

      {/* Kategori butonlari */}
      {kategoriSecenekleri.map((kat) => (
        <button
          key={kat.deger}
          onClick={() => kategoriDegistir(kat.deger)}
          className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-all ${
            seciliKategori === kat.deger
              ? kat.renk + " ring-1 ring-current"
              : "bg-white border-slate-200 text-slate-500 hover:bg-slate-50"
          }`}
        >
          {kat.ikon} {kat.etiket}
        </button>
      ))}
    </div>
  );
}

export default KategoriFiltresu;
