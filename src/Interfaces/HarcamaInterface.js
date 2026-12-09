// Harcama veri yapisi
// Her harcamanin bir id, baslik, tutar, kategori ve tarihi var

export const harcamaOlustur = (baslik, tutar, kategori) => {
  return {
    id: Date.now(),
    baslik: baslik,
    tutar: parseFloat(tutar),
    kategori: kategori,
    tarih: new Date().toLocaleDateString("tr-TR"),
  };
};

// Kategori secenekleri
export const kategoriSecenekleri = [
  { deger: "yemek", etiket: "Yemek", ikon: "🍔", renk: "bg-orange-50 text-orange-600 border-orange-200" },
  { deger: "ulasim", etiket: "Ulaşım", ikon: "🚌", renk: "bg-blue-50 text-blue-600 border-blue-200" },
  { deger: "eglence", etiket: "Eğlence", ikon: "🎬", renk: "bg-purple-50 text-purple-600 border-purple-200" },
  { deger: "alisveris", etiket: "Alışveriş", ikon: "🛒", renk: "bg-pink-50 text-pink-600 border-pink-200" },
  { deger: "fatura", etiket: "Fatura", ikon: "📄", renk: "bg-red-50 text-red-600 border-red-200" },
  { deger: "diger", etiket: "Diğer", ikon: "📌", renk: "bg-gray-50 text-gray-600 border-gray-200" },
];
