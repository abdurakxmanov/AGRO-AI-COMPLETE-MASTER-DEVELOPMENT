# AGRO AI

**Qishloq xo'jaligi intellekti va aqlli ta'minot zanjiri platformasi**

AGRO AI — O'zbekiston uchun mo'ljallangan, kelajakda xalqaro miqyosga kengaytiriladigan raqamli qishloq xo'jaligi ekotizimi. Platforma fermer xo'jaliklari, issiqxonalar, chorvachilik, sut va go'sht ishlab chiqarish, ipakchilik, asalarichilik, oziq-ovqat ta'minoti, logistika, bandlik hamda import-eksport jarayonlarini yagona tizimda birlashtiradi.

> **Loyiha holati:** MVP (demo). Asosiy interfeys va modullar ishlaydi, tashqi integratsiyalar (real AI, ob-havo API, to'lov, IoT, jonli GPS, backend) keyingi bosqichda ulanadi.

## Loyiha maqsadlari

- Qishloq xo'jaligi faoliyatini raqamlashtirish va samaradorlikni oshirish
- Hosil, chorvachilik, ipakchilik va asalarichilik jarayonlarini boshqarish
- Fermerlar, ishlab chiqaruvchilar va xaridorlarni to'g'ridan-to'g'ri bog'lash
- Oziq-ovqat ta'minoti zanjiri va logistikani shaffof qilish
- Asalarilar va dala ishchilarini xavfsizlik xatarlaridan ogohlantirish
- Qishloq hududlarida bandlik va o'z-o'zini band qilish imkoniyatlarini kengaytirish
- Tahlil va hisobotlar orqali qaror qabul qilishni qo'llab-quvvatlash

## Asosiy imkoniyatlar

- **Boshqaruv paneli:** KPI ko'rsatkichlar, grafiklar, ogohlantirishlar, so'nggi faoliyat
- **AI yordamchi (demo):** qishloq xo'jaligi bo'yicha savol-javob interfeysi, tavsiyalar
- **Dehqonchilik va dalalar:** ekinlar, dalalar, ekish/sug'orish/hosil rejalari, GIS xarita (demo)
- **Issiqxonalar:** muhit ko'rsatkichlari, ogohlantirishlar (demo sensor ma'lumotlari)
- **Chorvachilik, sut va go'sht:** fermalar, partiyalar, ishlab chiqarish va kuzatuv yozuvlari
- **Ipakchilik:** ipak qurti partiyalari, oziqlantirish, pilla ishlab chiqarish
- **Ozuqa qayta ishlash:** qishloq xo'jaligi qoldiqlarini chorva ozuqasi sifatida e'lon qilish
- **Asalarichilik va BeeSafe:** asalarilar, ishlov ogohlantirishlari, xavf darajalari, tekshiruv talablari
- **Ishchi xavfsizligi:** cheklangan zonalar, ruxsat holati, mas'ul shaxs
- **Agro bozor:** mahsulotlar, qidiruv/filtr, savat demo, buyurtma oqimi
- **Oziq-ovqat ta'minoti:** do'kon/restoran/ulgurji xaridorlar uchun shartnomalar va buyurtmalar
- **Logistika:** yetkazib berish holatlari, transport yo'nalishlari (jonli GPS yo'q)
- **Bandlik va o'z-o'zini band qilish:** ish e'lonlari, arizalar, imkoniyatlar
- **Import/Eksport:** savdo so'rovlari, hujjatlar ro'yxati, yetkazib berish yozuvlari
- **Ob-havo (demo):** joriy ko'rsatkichlar va prognoz interfeysi
- **Tahlil va hisobotlar:** grafiklar, jadval, CSV eksport
- **Bildirishnomalar:** markazlashtirilgan ogohlantirishlar, o'qilgan/o'qilmagan holati
- **Administratsiya:** foydalanuvchilar, rollar, moderatsiya va faoliyat jurnali (demo)
- **Sozlamalar:** profil, til, mavzu, avtomatik mavzu jadvali

## Texnologik stek

### Frontend
- React 19
- Vite
- JavaScript (ES6+) + JSX
- React Router
- Tailwind CSS
- Lucide React
- Zustand
- React Hook Form + Zod
- Recharts
- React Leaflet + Leaflet (OpenStreetMap)
- Axios
- i18next + react-i18next
- date-fns

### Backend uchun tayyor arxitektura (rejalashtirilgan)
- Node.js + Express.js
- MongoDB + Mongoose
- JWT + bcrypt

## Loyiha tuzilmasi

```text
src/
  app/                # App, router, himoyalangan route
  components/         # Umumiy UI, layout, jadval, chart, xarita komponentlari
  constants/          # Rollar, navigatsiya
  data/               # Demo ma'lumotlar
  i18n/               # i18n sozlamasi
  layouts/            # Dashboard va Auth layoutlar
  locales/            # uz, ru, en tarjimalar
  pages/              # Sahifalar
  services/           # API/AI/weather integratsiya qatlamlari (tayyor)
  store/              # Zustand storelar
  styles/             # Global Tailwind uslublari
  utils/              # Yordamchi funksiyalar
```

## O'rnatish va ishga tushirish

### Talablar
- Node.js 18+ (tavsiya: 20+)
- npm

### 1. Loyihani klonlash

```bash
git clone https://github.com/abdurakxmanov/AGRO-AI-COMPLETE-MASTER-DEVELOPMENT.git
cd AGRO-AI-COMPLETE-MASTER-DEVELOPMENT
```

### 2. Bog'liqliklarni o'rnatish

```bash
npm install
```

### 3. Muhit o'zgaruvchilarini sozlash

`.env.example` faylidan nusxa oling va kerakli qiymatlarni kiriting:

```bash
cp .env.example .env
```

Windows PowerShell uchun:

```powershell
Copy-Item .env.example .env
```

`.env` namunasi:

```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_WEATHER_API_KEY=
VITE_AI_API_KEY=
VITE_MAP_TILE_URL=https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png
```

> **Muhim:** `.env` fayli maxfiy ma'lumotlarni o'z ichiga olishi mumkin. Uni GitHub'ga yuklamang. `.gitignore` da `.env` allaqachon kiritilgan.

### 4. Dasturni ishga tushirish

```bash
npm run dev
```

### 5. Production build

```bash
npm run build
npm run preview
```

## Demo kirish ma'lumotlari

- **Administrator:** `admin@agroai.uz` / `demo1234`
- **Fermer:** `farmer@agroai.uz` / `demo1234`
- **Agronom:** `agro@agroai.uz` / `demo1234`

> Demo autentifikatsiya LocalStorage asosida ishlaydi. Bu production xavfsizlik yechimi emas.

## Foydalanuvchi rollari

Platformada quyidagi rollar uchun navigatsiya va ko'rinishlar moslashtirilgan:

- ADMIN
- FARMER
- AGRONOMIST
- GREENHOUSE_OWNER
- SILK_PRODUCER
- BEEKEEPER
- LIVESTOCK_FARMER
- DAIRY_PRODUCER
- MEAT_PRODUCER
- HOUSEHOLD_CUSTOMER
- STORE_OWNER
- SUPERMARKET_MANAGER
- RESTAURANT_OWNER
- MARKET_VENDOR
- WHOLESALE_BUYER
- DISTRIBUTOR
- TRANSPORT_PROVIDER
- DRIVER
- WAREHOUSE_MANAGER
- WORKER

Backend ulanganda avtorizatsiya va ruxsatlar server tomonida majburiy tekshirilishi kerak.

## Til va mavzu

- **Tillar:** O'zbekcha (asosiy), Русский, English
- **Mavzular:** Yorug', Qorong'i, Avtomatik
- **Avtomatik rejim:** 06:00–18:00 yorug', 18:00–06:00 qorong'i (foydalanuvchi mahalliy vaqti bo'yicha)
- Tanlangan til va mavzu sozlamalari brauzerda saqlanadi

## Xavfsizlik va mas'uliyat cheklovlari

- Pestitsidlar, kimyoviy ishlov va dala xavfsizligi bo'yicha ko'rsatmalar faqat axborot uchun. Amaldagi yorliq, qoidalar va mutaxassis xulosasiga amal qiling.
- Dala vakolatli tekshiruvsiz "xavfsiz" deb belgilanmaydi.
- Ozuqa mosligi hayvon turi, mahsulot holati va saqlash sharoitiga qarab ekspert tomonidan tekshirilishi kerak.
- AI tavsiyalari taxminiy bo'lishi mumkin; yakuniy qaror mutaxassis tomonidan qabul qilinadi.
- Demo statistikalar real backend ma'lumotlari sifatida qabul qilinmasligi kerak.

## Integratsiya holati

| Integratsiya | Holat | Izoh |
|---|---|---|
| AI provayder | Demo | `VITE_AI_API_KEY` va backend orqali ulanish kerak |
| Ob-havo API | Demo | `VITE_WEATHER_API_KEY` va backend proxy tavsiya etiladi |
| Xarita (OSM) | Ishlaydi | Demo koordinatalar; aniq GIS chegaralar keyin qo'shiladi |
| IoT sensorlar | Rejalashtirilgan | Hozir demo ko'rsatkichlar |
| To'lov tizimi | Rejalashtirilgan | Real tranzaksiya yo'q, karta ma'lumotlari saqlanmaydi |
| SMS/Email/Push | Rejalashtirilgan | Bildirishnoma provayderi ulanmagan |
| Jonli GPS | Rejalashtirilgan | Soxta jonli kuzatuv ko'rsatilmaydi |

## Ma'lum cheklovlar

- Backend (Node.js/Express/MongoDB) ulanmagan, ma'lumotlar demo ko'rinishida
- Real AI, ob-havo, to'lov va IoT integratsiyalari ulanmagan
- Ba'zi modullarda to'liq CRUD/backend sinxronizatsiya hali yakunlanmagan
- Demo GIS koordinatalari taxminiy; rasmiy chegaralar ishlatilmagan
- Lokalizatsiya katta qamrovda qilingan, ammo ayrim demo kontent va qolgan mayda label'lar uchun qo'shimcha audit foydali

## Keyingi rivojlantirish rejalari

1. **Backend:** Node.js + Express + MongoDB, JWT autentifikatsiya, RBAC
2. **Real integratsiyalar:** AI, ob-havo, to'lov, SMS/email/push
3. **To'liq CRUD:** barcha modullar uchun server bilan sinxron ma'lumotlar
4. **GIS kengaytirish:** haqiqiy hududiy ma'lumotlar, geofencing, qatlamlar
5. **IoT va monitoring:** issiqxona/dala sensorlari, real vaqt ogohlantirishlari
6. **Sifat kafolati:** testlar (unit/integration/e2e), CI/CD, xavfsizlik auditi

## Litsenziya

Ushbu loyiha hozircha hackathon/MVP maqsadida ishlab chiqilgan. Litsenziya keyinchalik qo'shilishi mumkin.
