# 🛍️ E-Commerce Web Application (E-Ticaret Platformu)

Bu proje, modern web teknolojileri kullanılarak geliştirilmiş, yüksek performanslı ve kullanıcı dostu bir e-ticaret platformudur. Proje kapsamında sepet yönetimi, dinamik filtreleme, ürün detay sayfaları ve responsive tasarım gibi temel özellikler titizlikle uygulanmıştır.

---

## 🚀 Kullanılan Teknolojiler

* **Core**: React (Functional Components, Hooks)
* **Language**: TypeScript (Tip güvenliği ve sürdürülebilir kod mimarisi için)
* **State Management**: Zustand (Performanslı ve merkezi state yönetimi, sepet verileri için persist middleware kullanımı)
* **Data Fetching**: TanStack Query (React Query) (Sunucu verilerinin önbelleğe alınması ve yönetimi)
* **Styling**: Tailwind CSS (Modern ve hızlı UI geliştirme süreci)
* **Icons**: Lucide React
* **Routing**: React Router DOM (Dinamik ve nested route yapıları)
* **API**: Axios tabanlı API entegrasyonu

---

## 📦 Proje Özellikleri

### 🏠 Ana Sayfa

* Hero section (landing alanı)
* Dinamik istatistikler (ürün, marka, kullanıcı)
* Yeni gelen ürünler (New Arrivals)
* Çok satan ürünler (Top Selling)
* Responsive tasarım

---

### 🛒 Ürün Listeleme & Kategori

* API üzerinden ürünlerin çekilmesi
* Kategori bazlı filtreleme
* Fiyat aralığı filtreleme
* Ürün tipine göre filtreleme
* Responsive filtre paneli (mobil uyumlu)

---

### 📄 Ürün Detay Sayfası

* Ürün detay bilgileri
* Rating sistemi (UI)
* Renk ve beden seçimi
* Adet seçimi
* Sepete ekleme işlemi
* Benzer ürünler (related products)

---

### 🧺 Sepet (Cart) Yönetimi

* Ürün ekleme / çıkarma
* Ürün adedi güncelleme
* Sepet kalıcı (persist ile localStorage)
* Toplam fiyat hesaplama
* İndirim ve kargo hesaplama

---

### 🔍 Kullanıcı Deneyimi

* Loading ve error state yönetimi
* Responsive (mobil-first) tasarım
* Modern ve sade UI yaklaşımı
* Akıcı geçişler ve hover efektleri

---

## 🧠 State Yönetimi

* **Server State** → TanStack Query
  (API verileri, cache, loading & error yönetimi)

* **Client State** → Zustand
  (Sepet, kullanıcı etkileşimleri)

---

## 🧩 Proje Mimarisi

Proje, sürdürülebilirlik ve okunabilirlik odaklı olarak modüler bir yapıda geliştirilmiştir:

```
src
 ├ components     # Tekrar kullanılabilir UI bileşenleri
 ├ pages          # Sayfa bazlı yapılar
 ├ services       # API işlemleri
 ├ store          # Zustand global state
 ├ hooks          # Custom hooklar
 ├ types          # TypeScript modelleri
```

---

## 🔗 API

Projede veri kaynağı olarak aşağıdaki API kullanılmıştır:

* https://fakestoreapiserver.reactbd.org/api

---

## ⚙️ Kurulum

Projeyi çalıştırmak için:

```bash
npm install
npm run dev
```

---

## 🎯 Amaç

Bu proje ile:

* Modern React mimarisi
* State management yaklaşımı
* API entegrasyonu
* Component bazlı yapı
* UI/UX tasarım uyumu

gibi konulardaki yetkinliğimi göstermeyi hedefledim.

---

## ✨ Ekstra Notlar

* Proje tamamen **component bazlı** geliştirilmiştir
* Kod okunabilirliği ve sürdürülebilirlik ön planda tutulmuştur
* Figma tasarımına mümkün olduğunca sadık kalınmıştır

---

## 👨‍💻 Geliştirici

**Doğukan Yaşar**
---------------------------------------------------------

- Web projesi oluşturuldu. 
- Gerekli klasörler oluşturuldu.
---------------------------------------------------------
- Tekrar kullanılabilir componentler oluşturuldu
- Zustand ile state yönetimi kuruldu ve store klasörü eklendi
- Footer componenti global kullanım için oluşturuldu
- HomePage sayfası temel olarak hazırlandı (iyileştirilecek)
- API istekleri için services klasörü oluşturuldu
- Tip güvenliği için Product interface tanımlandı
---------------------------------------------------------
- Button componenti oluşturdum ve tüm sayfalardaki butonları tek bir component aracılığıyla oluşturuyorum
- Navbar componentimi mobil cihazlara uyumlu olacak şekilde güncelledim (responsive)
- Basket, Category ve Product Detail sayfalarını oluşturdum (iyileştirmeler devam ediyor)
- Category sayfasında filtreleme işlemi üzerinde çalıştım
- Fiyat aralığı belirlemede max fiyat çalışıyor ancak min kısmı çalışmıyor
- Min fiyat filtresini düzelttikten sonra filtreleme işlemini ayrı bir component olacak şekilde güncelleyeceğim
---------------------------------------------------------
- Anasayfadaki logoları kod karmaşıklığını azaltmak için ayrı bir component olarak oluşturdum
- Filtreleme işleminde minimum ve maksimum fiyat aralığını sorunsuz şekilde çalışır hale getirdim
- Filtreleme kartını ayrı bir component haline getirerek sayfa yapısından ayırdım
- Tüm sayfaların API response yapılarını kontrol ettim ve gerekli düzeltmeleri yaptım
- Button componenti oluşturdum ve tüm sayfalardaki butonları tek bir component üzerinden yönetmeye başladım
---------------------------------------------------------
- Search bar'da tittle'a göre arama ekledim. Kodlar karmaşıklaştığı için karmaşıklığı önlemek için search bar'ı ayrı bir component olarak oluşturdum