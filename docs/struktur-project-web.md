# Struktur Project Web Buybuy

Dokumen ini menggambarkan kondisi web Buybuy saat ini dan struktur target untuk implementasi halaman berdasarkan desain di [design/](../design/). Repository menggunakan pnpm workspace dan Turborepo dengan dua aplikasi: `apps/web` untuk frontend dan `apps/api` untuk REST API.

## Stack dan kondisi saat ini

- `apps/web`: Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, dan komponen shadcn/ui bergaya `base-nova`.
- `apps/api`: NestJS 11 sebagai backend/API.
- Root repository: pnpm workspace (`apps/*`) dan task runner Turborepo.
- Route group dan direktori fitur sudah dibuat, tetapi sebagian besar masih kosong. Saat ini halaman root masih berupa halaman uji; route bisnis belum diimplementasikan.
- Direktori fitur customer saat ini bernama `features/costumer/`. Gunakan ejaan `customer` untuk penamaan baru dan rapikan direktori lama saat implementasi fitur dilakukan.

Struktur sumber web yang sudah ada:

```text
apps/web/
├── app/
│   ├── (auth)/                 # Route group; saat ini belum berisi halaman
│   ├── (customer)/             # Route group; saat ini belum berisi halaman
│   ├── admin/                  # Area /admin; saat ini belum berisi halaman
│   ├── owner/                  # Area /owner; saat ini belum berisi halaman
│   ├── globals.css
│   ├── icon.svg
│   ├── layout.tsx
│   ├── not-found.tsx
│   └── page.tsx                # Beranda / (saat ini halaman uji)
├── components/
│   └── ui/
│       ├── button.tsx
│       └── toast.tsx
├── features/
│   ├── admin/{api,components,schemas,types,views}/
│   ├── auth/{api,components,schemas,types,views}/
│   ├── costumer/{api,components,schemas,types,views}/
│   └── owner/{api,components,schemas,types,views}/
├── lib/
│   └── utils.ts
├── public/
│   └── icons/
├── components.json
├── next.config.ts
├── package.json
└── tsconfig.json
```

Folder dalam `features/` dan sebagian route group di atas adalah direktori yang sudah tersedia, bukan berarti halaman atau modul API-nya sudah dibuat. Struktur route berikut merupakan target implementasi yang mengikuti desain.

## Rute target

Nama folder dalam tanda kurung adalah route group Next.js dan tidak menjadi bagian URL. Beranda `/` tetap menggunakan `app/page.tsx`; jangan menambahkan `page.tsx` lain yang juga memetakan ke `/`.

### Autentikasi

```text
app/(auth)/
├── layout.tsx
├── login/page.tsx
├── register/page.tsx
├── forgot-password/page.tsx
├── reset-password/page.tsx
└── verify-email/page.tsx
```

### Storefront dan customer

```text
app/
├── page.tsx                          # Beranda storefront: /
├── (customer)/
│   ├── products/page.tsx             # Katalog, pencarian, filter, paginasi
│   ├── products/[productId]/page.tsx
│   ├── cart/page.tsx
│   ├── checkout/page.tsx
│   ├── orders/
│   │   ├── page.tsx
│   │   └── [orderId]/
│   │       ├── page.tsx              # Detail dan pelacakan pesanan
│   │       ├── payment/page.tsx
│   │       └── items/[orderItemId]/review/page.tsx
│   └── account/
│       ├── profile/page.tsx
│       ├── addresses/page.tsx
│       └── notifications/page.tsx
└── ...
```

### Admin

```text
app/admin/
├── layout.tsx
├── page.tsx                          # Ringkasan operasional
├── products/
│   ├── page.tsx
│   ├── new/page.tsx
│   └── [productId]/edit/page.tsx
├── categories/page.tsx
├── inventory/page.tsx
├── orders/
│   ├── page.tsx
│   └── [orderId]/page.tsx
├── shipments/
│   ├── page.tsx
│   └── [shipmentId]/page.tsx
├── transactions/page.tsx
├── customers/page.tsx
├── reviews/page.tsx
├── notifications/page.tsx
└── profile/page.tsx
```

### Owner

```text
app/owner/
├── layout.tsx
├── page.tsx                          # Ringkasan bisnis
├── sales/page.tsx
├── financial-reports/page.tsx
├── expenses/page.tsx
├── products/page.tsx                 # Biaya dan margin
├── categories/page.tsx
├── inventory/page.tsx
├── orders/
│   ├── page.tsx
│   └── [orderId]/page.tsx
├── transactions/
│   ├── page.tsx
│   └── [transactionId]/page.tsx
├── accounts/
│   ├── page.tsx
│   └── [userId]/page.tsx
├── audit-logs/page.tsx
├── store-settings/page.tsx
└── profile/page.tsx
```

## Struktur fitur target

Ikuti pola direktori yang sudah disiapkan: route `page.tsx` menghubungkan URL ke view fitur, sementara komponen, validasi, tipe, dan fungsi API tetap dikelompokkan di fitur pemiliknya.

```text
features/
├── auth/
│   ├── api/
│   ├── components/
│   ├── schemas/
│   ├── types/
│   └── views/
├── customer/                         # Standarkan dari nama lama "costumer"
│   ├── api/
│   ├── components/
│   ├── schemas/
│   ├── types/
│   └── views/
├── admin/
│   ├── api/
│   ├── components/
│   ├── schemas/
│   ├── types/
│   └── views/
└── owner/
    ├── api/
    ├── components/
    ├── schemas/
    ├── types/
    └── views/
```

Tambahkan subdirektori hanya saat dibutuhkan. Letakkan elemen UI generik lintas fitur di `components/ui/`, layout umum seperti header/footer di `components/layout/`, dan helper bersama di `lib/`. Komponen navigasi khusus admin atau owner tetap menjadi bagian dari fitur atau layout area tersebut.

## Integrasi API tanpa BFF

Web **tidak menggunakan BFF**. Jangan membuat Next.js Route Handler di `app/api/` sebagai proxy backend. Fitur web memanggil NestJS secara langsung melalui fungsi pada `features/<fitur>/api/` dan klien bersama di `lib/api/client.ts`.

```text
Browser / Next.js Server Component
    → features/<fitur>/api/
    → lib/api/client.ts
    → REST API NestJS di apps/api
```

Atur URL API dari environment frontend, misalnya `NEXT_PUBLIC_API_URL`, karena browser perlu mengetahui alamat API. Nilai dengan prefiks `NEXT_PUBLIC_` bersifat publik; jangan simpan secret di dalamnya. Jika Server Component memerlukan data, ia juga dapat meminta NestJS secara langsung dari server Next.js, bukan melalui Route Handler perantara.

Karena browser terhubung langsung ke API, konfigurasi CORS NestJS harus mengizinkan origin web yang digunakan. Jika autentikasi memakai cookie lintas origin, atur kredensial CORS dan atribut cookie dengan benar. Detail mekanisme sesi/token mengikuti implementasi API; jangan menganggap pemeriksaan role di UI sebagai kontrol keamanan. NestJS tetap harus memvalidasi autentikasi, role, izin, dan akses terhadap setiap data/operasi.

API NestJS saat ini masih berupa scaffold: bootstrap, controller/service awal, dan direktori modul domain seperti `auth`, `products`, `orders`, dan `users` sudah disiapkan, tetapi endpoint domain belum diimplementasikan. Bentuk URL/metode pada klien web harus mengikuti kontrak API setelah endpoint tersedia.

## Aset dan konfigurasi

- `public/icons/` dan `public/images/`: aset statis yang diakses melalui URL publik, misalnya `/icons/buybuy-icon.svg`.
- `app/globals.css`: import Tailwind, konfigurasi token desain dan gaya global.
- `components.json`: konfigurasi shadcn/ui dan alias komponen.
- `@/*`: alias TypeScript ke root `apps/web/`, misalnya `@/components/ui/button`.
