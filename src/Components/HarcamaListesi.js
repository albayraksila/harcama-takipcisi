import React from "react";
import HarcamaKarti from "./HarcamaKarti";

function HarcamaListesi({ harcamalar, silmeIslemi, duzenlemeIslemi }) {
  if (harcamalar.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-4xl mb-3">💸</div>
        <p className="text-slate-400 text-sm">
          Henüz harcama eklenmemiş. Yukarıdaki formu kullanarak ilk harcamanı
          ekle!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {harcamalar.map((harcama) => (
        <HarcamaKarti
          key={harcama.id}
          harcama={harcama}
          silmeIslemi={silmeIslemi}
          duzenlemeIslemi={duzenlemeIslemi}
        />
      ))}
    </div>
  );
}

export default HarcamaListesi;
