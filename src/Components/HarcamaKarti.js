import React from "react";
import { kategoriSecenekleri } from "../Interfaces/HarcamaInterface";

function HarcamaKarti({ harcama, silmeIslemi, duzenlemeIslemi }) {
  // Kategori bilgisini bul
  const kategoriBilgi = kategoriSecenekleri.find(
    (k) => k.deger === harcama.kategori
  ) || kategoriSecenekleri[5]; // varsayilan: Diger

  return (
    <div className="bg-white rounded-lg border border-slate-200 p-4 hover:shadow-sm transition-shadow">
      <div className="flex items-start justify-between gap-3">
        {/* Sol kisim - ikon ve bilgiler */}
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <span
            className={`flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center text-lg border ${kategoriBilgi.renk}`}
          >
            {kategoriBilgi.ikon}
          </span>

          <div className="min-w-0 flex-1">
            <h3 className="text-sm font-semibold text-slate-800 truncate">
              {harcama.baslik}
            </h3>
            <div className="flex items-center gap-2 mt-0.5">
              <span
                className={`text-xs px-2 py-0.5 rounded-full border ${kategoriBilgi.renk}`}
              >
                {kategoriBilgi.etiket}
              </span>
              <span className="text-xs text-slate-400">{harcama.tarih}</span>
            </div>
          </div>
        </div>

        {/* Sag kisim - tutar ve butonlar */}
        <div className="flex flex-col items-end gap-2">
          <span className="text-base font-bold text-slate-800 whitespace-nowrap">
            ₺{harcama.tutar.toFixed(2)}
          </span>

          <div className="flex gap-1">
            <button
              onClick={() => duzenlemeIslemi(harcama)}
              className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
              title="Düzenle"
            >
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                />
              </svg>
            </button>
            <button
              onClick={() => silmeIslemi(harcama.id)}
              className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
              title="Sil"
            >
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HarcamaKarti;
