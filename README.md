# Harcama Takipçisi

React ve Tailwind CSS kullanılarak geliştirilmiş bir harcama takip uygulaması.

## Proje Hakkında

Bu proje, günlük harcamaların takip edilmesi amacıyla geliştirilmiştir. Kullanıcılar harcamalarını kategorilere ayırarak ekleyebilir, düzenleyebilir ve silebilir. Tüm veriler tarayıcı üzerindeki LocalStorage'da saklanır.

## Kullanılan Teknolojiler

- **React** (Create React App ile oluşturuldu)
- **Tailwind CSS** (CDN üzerinden)
- **JavaScript (ES6+)**
- **LocalStorage** (veri saklama)

## Özellikler

- Harcama ekleme (başlık, tutar, kategori)
- Harcama düzenleme (güncelleme)
- Harcama silme
- Harcama listeleme
- Kategori bazlı filtreleme (Yemek, Ulaşım, Eğlence, Alışveriş, Fatura, Diğer)
- Toplam harcama gösterimi
- Kategori bazlı özet kartları
- LocalStorage ile veri kalıcılığı
- Responsive (mobil uyumlu) tasarım
- Tüm verileri temizleme özelliği

## Proje Yapısı

```
src/
├── Components/
│   ├── HarcamaFormu.js      # Harcama ekleme/düzenleme formu
│   ├── HarcamaKarti.js      # Tekli harcama kartı
│   ├── HarcamaListesi.js    # Harcama listesi
│   └── KategoriFiltresu.js  # Kategori filtre butonları
├── Interfaces/
│   └── HarcamaInterface.js  # Veri modeli ve sabitler
├── Pages/
│   └── AnaSayfa.js          # Ana sayfa (CRUD işlemleri + state)
├── App.js
├── index.js
└── index.css
```

## Kurulum

```bash
npm install
npm start
```

Uygulama varsayılan olarak `http://localhost:3000` adresinde açılır.

## Canlı Demo

[https://harcama-takipci.netlify.app](https://harcama-takipci.netlify.app)

## Ekran Görüntüsü

![Uygulama Ekran Görüntüsü](screenshot.png)
