# Product Requirements Document (PRD)

# Mini Marketplace — Multi-Vendor E-Commerce

| Metadata             | Detail                                  |
| -------------------- | --------------------------------------- |
| Versi                | 1.0 (draft MVP)                         |
| Status               | Proposed                                |
| Target               | 30 hari pengembangan mandiri            |
| Platform             | Responsive web application              |
| Arsitektur           | Modular monolith, Next.js BFF + NestJS  |
| Lingkungan transaksi | Payment sandbox dan simulasi pengiriman |

## 1. Latar belakang

Marketplace menyediakan tempat bagi penjual untuk menawarkan produk fisik dan pembeli untuk melakukan transaksi secara online. Project ini merupakan portofolio software engineering dengan penekanan pada konsistensi transaksi, keamanan, pengelolaan stok, integrasi pembayaran, dan pemrosesan pekerjaan asynchronous. Project dikembangkan secara mandiri dengan dokumentasi resmi dan pengujian sebagai sumber pembelajaran utama.

## 2. Tujuan dan indikator keberhasilan

- Pembeli dapat menemukan produk, memasukkan ke keranjang, checkout, membayar melalui sandbox, dan memantau pesanan.
- Penjual dapat mengelola toko, produk, stok, serta memproses pesanan miliknya.
- Admin dapat memantau pengguna, toko, dan transaksi serta menonaktifkan toko atau produk bermasalah.
- Sistem tidak mengizinkan stok negatif, konfirmasi pembayaran ganda, atau akses lintas toko yang tidak sah.
- Alur utama memiliki integration test, dokumentasi API, dan panduan menjalankan aplikasi.
- Aplikasi dapat didemonstrasikan melalui deployment atau lingkungan lokal yang dapat direproduksi.
- Pengembang mampu menjelaskan alur transaksi, database locking, idempotency, queue, caching, dan authorization tanpa bantuan agentic AI.

## 3. Scope MVP

### In scope

Authentication, multi-role authorization, satu toko per seller, kategori global, katalog produk fisik tanpa varian, stok, keranjang, alamat, checkout satu toko per transaksi, payment sandbox, reservasi stok, expiration job, pengiriman simulasi, riwayat transaksi, dashboard seller/admin sederhana, pengujian, dokumentasi dan deployment dasar.

### Out of scope

Checkout lintas toko dalam satu pembayaran, komisi dan pencairan saldo seller, pembayaran produksi, refund otomatis, retur, voucher, flash sale, wishlist, chat, ulasan, rekomendasi produk, varian SKU, aplikasi mobile, integrasi ekspedisi production, microservices, Kubernetes dan multi-warehouse.

Tidak ada perpindahan uang nyata atau pengiriman paket nyata dalam MVP. Integrasi production membutuhkan desain settlement, rekonsiliasi, kebijakan retur/refund, dan penanganan transaksi bermasalah yang lebih lengkap.

## 4. Pengguna dan hak akses

| Kemampuan                        | CUSTOMER                | SELLER                      | ADMIN                |
| -------------------------------- | ----------------------- | --------------------------- | -------------------- |
| Melihat katalog publik           | Ya                      | Ya                          | Ya                   |
| Keranjang, checkout, pembayaran  | Ya                      | Jika memiliki role CUSTOMER | Tidak diperlukan     |
| Membuat toko                     | Melalui aktivasi seller | Satu toko                   | Tidak                |
| Kelola produk dan stok           | Tidak                   | Toko sendiri                | Moderasi saja        |
| Kelola pengiriman                | Tidak                   | Pesanan toko sendiri        | Monitoring           |
| Lihat riwayat pembelian          | Milik sendiri           | Jika memiliki role CUSTOMER | Monitoring transaksi |
| Kelola kategori global           | Tidak                   | Tidak                       | Ya                   |
| Nonaktifkan pengguna/toko/produk | Tidak                   | Produk sendiri              | Ya                   |

Registrasi publik memberikan role CUSTOMER. Pengguna dapat mengaktifkan SELLER dengan membuat toko tanpa akun baru. ADMIN tidak dapat diperoleh melalui registrasi publik; akun admin disediakan melalui seed atau mekanisme administratif. Semua pemeriksaan role dan kepemilikan resource dilakukan pada NestJS, bukan hanya UI. Seller yang tokonya dinonaktifkan tidak dapat menerima pesanan baru, tetapi tetap perlu menangani pesanan yang sudah dibayar melalui alur yang sah.

## 5. Functional requirements

Prioritas P0 = wajib MVP; P1 = jika waktu memungkinkan.

| ID       | Prioritas | Requirement dan acceptance criteria                                                                                                                                   |
| -------- | --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| AUTH-01  | P0        | Registrasi email/password, login, logout, hash password, access/refresh token dan revocation sesi. Email unik; kredensial salah ditolak.                              |
| AUTH-02  | P0        | Verifikasi email dan resend dengan expiry, cooldown dan rate limit; pengguna belum terverifikasi tidak dapat checkout atau membuka toko.                              |
| AUTH-03  | P1        | Forgot/reset password; token sekali pakai dengan expiry. Google OAuth ditunda jika mengganggu target.                                                                 |
| STORE-01 | P0        | Customer terverifikasi dapat membuat satu toko dan mendapat role SELLER secara atomik.                                                                                |
| STORE-02 | P0        | Seller dapat memperbarui nama, deskripsi, alamat asal pengiriman dan status produk tokonya.                                                                           |
| CAT-01   | P0        | Admin dapat membuat, mengubah dan menonaktifkan kategori. Kategori yang masih digunakan tidak dihapus secara destruktif.                                              |
| PROD-01  | P0        | Seller membuat/mengubah produk: nama, deskripsi, kategori, harga IDR, berat gram, stok dan gambar. Harga positif; stok nonnegatif; ownership wajib.                   |
| PROD-02  | P0        | Katalog publik menampilkan produk aktif dari toko aktif, dengan search, filter kategori, pagination dan detail produk.                                                |
| INV-01   | P0        | Seller dapat menambah atau mengurangi stok tersedia; perubahan dicatat sebagai stock movement dan tidak mengganggu stok reservasi.                                    |
| CART-01  | P0        | Customer menambah, mengubah jumlah dan menghapus item keranjang sendiri. Cart bukan reservasi stok; validasi ulang saat checkout.                                     |
| ADDR-01  | P0        | Customer mengelola alamat pengiriman sendiri. Order menyimpan snapshot alamat agar tidak berubah setelah checkout.                                                    |
| ORD-01   | P0        | Checkout hanya untuk item dari satu toko, menghitung harga dan ongkir di server, memvalidasi stok dan menyimpan snapshot produk/harga/kuantitas.                      |
| ORD-02   | P0        | Checkout atomik membuat order, detail, reservasi stok dan event outbox. Permintaan ulang dengan idempotency key yang sama tidak membuat order baru.                   |
| PAY-01   | P0        | Sistem membuat payment session melalui adapter gateway sandbox; amount dan reference berasal dari backend.                                                            |
| PAY-02   | P0        | Webhook diverifikasi sesuai dokumentasi provider; reference, amount, currency dan status dicocokkan. Event duplikat tidak mengubah stok atau order dua kali.          |
| PAY-03   | P0        | Pembayaran valid mengonfirmasi order dan mengonversi stok reservasi menjadi stok terjual secara atomik.                                                               |
| EXP-01   | P0        | Order unpaid mempunyai batas bayar; delayed job memeriksa status pembayaran dan membatalkan order yang telah benar-benar expired serta melepaskan stok satu kali.     |
| SHIP-01  | P0        | Mock shipping provider menghitung ongkir dari aturan sederhana yang terdokumentasi; harga ongkir disimpan pada order.                                                 |
| SHIP-02  | P0        | Seller dapat menandai pesanan dibayar sebagai siap dikirim dan dikirim, dengan resi simulasi. Pengiriman dan status delivered disimulasikan tanpa API logistik nyata. |
| ORD-03   | P0        | Customer melihat detail dan timeline pesanan sendiri; seller melihat pesanan toko sendiri.                                                                            |
| ADM-01   | P0        | Admin melihat pengguna, toko, produk dan transaksi serta melakukan moderasi. Aksi sensitif dicatat.                                                                   |
| DASH-01  | P1        | Dashboard seller: jumlah order, total penjualan dibayar dan stok rendah. Dashboard admin: jumlah pengguna, toko dan transaksi.                                        |
| NOTIF-01 | P1        | Email konfirmasi order/pembayaran melalui queue; kegagalan email tidak membatalkan transaksi.                                                                         |
| CACHE-01 | P1        | Cache katalog publik dengan Redis, TTL awal 5 menit, invalidasi saat produk/toko/kategori berubah. Harga dan stok saat checkout selalu berasal dari PostgreSQL.       |

## 6. Business flows dan aturan transaksi

### 6.1 Checkout

1. Customer memilih item dari satu toko dan alamat pengiriman.
2. API menghitung ulang harga, ongkir dan total; jika harga berubah dari quote yang dikonfirmasi, minta customer mengonfirmasi ulang.
3. Dalam transaksi PostgreSQL, kunci row inventory dalam urutan ID yang konsisten atau gunakan conditional atomic update. Periksa stok tersedia untuk seluruh item.
4. Buat order PENDING_PAYMENT, order items, payment intent lokal, stock reservation, stock movements dan outbox event. Commit hanya jika semua berhasil.
5. Setelah commit, dispatcher mengirim job ke BullMQ dan backend membuat payment session menggunakan reference stabil. Jangan menahan database transaction selama network request.
6. Apabila gateway gagal, order tetap dapat dicoba ulang sebelum expiry dengan reference yang sama; jangan membuat charge ganda. Status tidak pasti harus diperiksa melalui API provider.
7. Customer membayar di halaman sandbox. Redirect browser hanya untuk UX, bukan bukti pembayaran.

### 6.2 Pembayaran dan expiration

- Batas pembayaran awal: 15 menit, dihitung dari waktu order dibuat. Gateway harus dikonfigurasi mengikuti batas yang didukung; jika tidak sama, sesuaikan aturan expiry sebelum mengaktifkan adapter.
- Webhook dan expiration worker memakai transaksi dan penguncian order yang sama sehingga hanya satu transisi final dapat menang.
- Expiration worker tidak boleh menyimpulkan pembayaran gagal hanya karena webhook belum diterima. Periksa status otoritatif gateway dan pastikan pembayaran tidak lagi dapat diselesaikan sebelum melepas reservasi. Jika status belum pasti, pertahankan reservasi dan jadwalkan rekonsiliasi.
- Jika pembayaran berhasil sebelum expiry dan webhook datang terlambat, proses konfirmasi setelah verifikasi selama reservasi belum dilepas. Pembayaran yang ditemukan setelah reservasi dilepas menjadi kasus PAYMENT_REVIEW; jangan otomatis mengirim barang atau mengambil stok ulang. MVP menggunakan review manual, bukan refund otomatis.
- Jika status sudah PAID, COMPLETED atau EXPIRED, job yang sama tidak mengulang perubahan stok. Status final provider dan transisi legal harus diperiksa.
- Outbox dispatcher menjembatani commit PostgreSQL dan enqueue Redis; scan/reconciliation berkala mencari unpaid order yang terlewat. Outbox dan job dapat dikirim ulang, sehingga consumer harus idempotent.

### 6.3 Inventory

Gunakan `available_quantity` dan `reserved_quantity`, keduanya integer nonnegatif. Saat checkout qty berpindah dari available ke reserved. Saat pembayaran berhasil qty dikurangi dari reserved (penjualan). Saat order expired qty kembali dari reserved ke available. Semua perubahan tercatat dalam stock_movements dan dilakukan dalam transaksi bersama status order/reservasi. Penyesuaian stok seller hanya menyentuh available. Constraint database mencegah nilai negatif.

### 6.4 Pengiriman

Seller hanya memproses order PAID. Setelah packing, seller menandai shipment READY_TO_SHIP dan kemudian SHIPPED dengan resi mock. Simulasi delivered menyelesaikan order. Customer tidak dapat mengubah status shipment. Ongkir mock menggunakan tarif tetap per zona/berat yang didokumentasikan; tidak mengklaim sebagai tarif ekspedisi aktual.

## 7. State machine

| Entitas     | Status dan transisi                                                                                                                                                                                      |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Order       | PENDING_PAYMENT → PROCESSING → SHIPPED → COMPLETED; PENDING_PAYMENT → EXPIRED / CANCELLED (hanya bila pembayaran dipastikan tidak berhasil dan tidak dapat diselesaikan); kasus konflik → PAYMENT_REVIEW |
| Payment     | PENDING → PAID / FAILED / EXPIRED; FAILED → PENDING hanya bila retry diizinkan provider dan order masih valid; konflik pembayaran → REVIEW_REQUIRED                                                      |
| Reservation | ACTIVE → CONSUMED atau RELEASED; kedua status terminal                                                                                                                                                   |
| Shipment    | PENDING → READY_TO_SHIP → SHIPPED → DELIVERED                                                                                                                                                            |

Status pembayaran PAID tidak dapat diubah menjadi FAILED oleh webhook yang datang tidak berurutan. Status order PROCESSING berarti pembayaran terverifikasi. Order COMPLETED mengikuti shipment DELIVERED. Pembatalan setelah pembayaran, retur dan refund tidak termasuk MVP; kasus anomali tetap dicatat untuk review.

## 8. Data model (ERD konseptual)

| Tabel               | Atribut utama                                                                                                         |
| ------------------- | --------------------------------------------------------------------------------------------------------------------- |
| users               | id, name, email, password_hash, email_verified_at, status, created_at                                                 |
| roles / user_roles  | role_id, user_id; unique(user_id, role_id)                                                                            |
| sessions            | id, user_id, refresh_token_hash, expires_at, revoked_at                                                               |
| email_verifications | id, user_id, code_hash, expires_at, consumed_at, attempts                                                             |
| stores              | id, owner_id (unique), name, slug (unique), address, status                                                           |
| categories          | id, name, slug (unique), status                                                                                       |
| products            | id, store_id, category_id, name, slug, description, price, weight_grams, status                                       |
| product_images      | id, product_id, storage_public_id, url, position                                                                      |
| inventories         | product_id (unique), available_quantity, reserved_quantity                                                            |
| stock_movements     | id, product_id, order_id nullable, type, quantity, created_at                                                         |
| carts               | id, user_id (unique)                                                                                                  |
| cart_items          | cart_id, product_id, quantity; unique(cart_id, product_id)                                                            |
| addresses           | id, user_id, recipient, phone, address, city, province, postal_code                                                   |
| orders              | id, customer_id, store_id, order_number (unique), status, subtotal, shipping_fee, total, address_snapshot, expires_at |
| order_items         | id, order_id, product_id, product_name_snapshot, unit_price, quantity, weight_snapshot                                |
| stock_reservations  | id, order_id, product_id, quantity, status; unique(order_id, product_id)                                              |
| payments            | id, order_id, provider, merchant_reference (unique), provider_reference, amount, currency, status                     |
| payment_events      | id, provider, event_key, payment_id, received_at, processed_at; unique(provider, event_key)                           |
| shipments           | id, order_id (unique), courier, tracking_number, status                                                               |
| idempotency_keys    | user_id, operation, key, request_hash, resource_id; unique(user_id, operation, key)                                   |
| outbox_events       | id, event_type, payload, status, attempts, created_at, published_at                                                   |
| audit_logs          | id, actor_id, action, resource_type, resource_id, created_at                                                          |

Relasi utama: User M:N Role; User 1:1 Store (opsional); Store 1:N Product dan Order; Product 1:1 Inventory; Category 1:N Product; Order 1:N OrderItem, Reservation, Payment; Order 1:0..1 Shipment. Payment dapat memiliki beberapa attempt, tetapi satu order hanya boleh memiliki satu pembayaran sukses yang diterapkan. Gunakan constraint/index yang sesuai untuk enforce aturan tersebut dan catat anomali pembayaran tambahan.

Gunakan UUID untuk ID, timestamp UTC, nominal IDR dalam integer rupiah (misalnya bigint), bukan floating point. Tambahkan FK, unique, CHECK untuk kuantitas/harga, serta index berdasarkan query: product(store_id,status), order(customer_id,created_at), order(store_id,status,created_at), order(status,expires_at). Produk dengan histori order dinonaktifkan, bukan dihapus permanen. Prisma migration dapat memuat SQL tambahan untuk constraint dan partial index.

## 9. Arsitektur teknis

```text
Browser
  | HTTPS
Next.js (UI + BFF)
  | private HTTP
NestJS API (modular monolith)
  |-- PostgreSQL: authoritative business data
  |-- Redis: cache + BullMQ
  |-- Payment gateway sandbox
  |-- Cloudinary (product images)
  |-- Mock shipping provider
  |
BullMQ Worker (same codebase, separate process optional)
  |-- PostgreSQL / Redis / SMTP / payment status API

Payment gateway --> Public HTTPS webhook route --> NestJS
```

Browser mengakses API aplikasi melalui Next.js BFF; NestJS tidak perlu dibuka publik secara umum. Webhook pembayaran merupakan pengecualian: reverse proxy meneruskan route khusus ke NestJS dan handler memverifikasi autentisitas provider. BFF bukan pengganti authorization; API tetap melakukan validasi akses. Server component boleh mengambil data melalui server-side client ke API internal jika diperlukan tanpa mengekspos credential.

| Layer           | Teknologi                                                                      |
| --------------- | ------------------------------------------------------------------------------ |
| Workspace       | pnpm + Turborepo, apps/web dan apps/api                                        |
| Frontend        | Next.js, TypeScript, Tailwind CSS, shadcn/ui                                   |
| Backend         | NestJS, TypeScript, class-validator, Swagger                                   |
| Data            | PostgreSQL, Prisma, raw SQL selektif untuk locking/constraint                  |
| Auth            | JWT access/refresh, Argon2, HttpOnly cookies melalui BFF                       |
| Cache/queue     | Redis, BullMQ melalui @nestjs/bullmq                                           |
| Payment         | Adapter sandbox (DOKU atau Midtrans, pilih satu sesuai akses akun/dokumentasi) |
| Email/image     | Nodemailer/SMTP, Cloudinary                                                    |
| Logging/testing | Pino, Jest, Supertest, k6 opsional                                             |
| Deployment      | Docker Compose + Nginx + GitHub Actions CI                                     |

## 10. Backend modules

```text
apps/api/src/
  modules/
    auth/         # identity, sessions, verification
    users/        # profile, roles
    stores/       # seller onboarding and ownership
    categories/   # taxonomy
    products/     # catalog and images
    inventory/    # reserve, consume, release, adjustment
    cart/         # customer cart
    addresses/    # customer addresses
    orders/       # checkout and state transitions
    payments/     # provider adapter, webhook, reconciliation
    shipping/     # mock rates and tracking
    notifications/# email jobs
    admin/        # moderation and monitoring
  infrastructure/
    prisma/
    redis/
    queue/
    logger/
    storage/
  common/
```

Susunan merupakan rancangan awal; boleh disederhanakan saat implementasi. Jaga business logic di service domain, bukan controller/processor. Hindari abstractions yang tidak dibutuhkan oleh satu implementasi.

## 11. API contract awal

Prefix internal `/v1`; browser memakai `/api/...` melalui BFF. Daftar berikut adalah endpoint inti, bukan spesifikasi OpenAPI final.

| Method       | Endpoint                                                 | Akses                           |
| ------------ | -------------------------------------------------------- | ------------------------------- |
| POST         | /auth/register, /auth/login, /auth/refresh, /auth/logout | Auth flow                       |
| POST         | /auth/verify-email, /auth/resend-verification            | Auth flow                       |
| GET          | /products, /products/:id, /categories, /stores/:slug     | Public                          |
| POST         | /stores                                                  | Verified customer               |
| PATCH        | /seller/store                                            | Seller                          |
| GET/POST     | /seller/products                                         | Seller                          |
| PATCH        | /seller/products/:id                                     | Owner                           |
| POST         | /seller/products/:id/stock-adjustments                   | Owner                           |
| GET          | /cart                                                    | Customer                        |
| POST         | /cart/items                                              | Customer                        |
| PATCH/DELETE | /cart/items/:id                                          | Owner                           |
| GET/POST     | /addresses                                               | Customer                        |
| PATCH/DELETE | /addresses/:id                                           | Owner                           |
| POST         | /checkout/quote                                          | Customer                        |
| POST         | /orders                                                  | Customer; Idempotency-Key wajib |
| GET          | /orders, /orders/:id                                     | Customer owner                  |
| POST         | /orders/:id/payment-session                              | Customer owner                  |
| POST         | /webhooks/payments/:provider                             | Public, signature verified      |
| GET          | /seller/orders, /seller/orders/:id                       | Seller owner                    |
| PATCH        | /seller/orders/:id/shipment                              | Seller owner                    |
| GET          | /admin/users, /admin/stores, /admin/orders               | Admin                           |
| PATCH        | /admin/stores/:id/status, /admin/products/:id/status     | Admin                           |
| POST/PATCH   | /admin/categories, /admin/categories/:id                 | Admin                           |
| GET          | /health                                                  | Public minimal response         |

Gunakan DTO validation, pagination dengan batas maksimum, HTTP status code standar (400, 401, 403, 404, 409, 422, 429), format error konsisten, dan request ID. Jangan mengekspos stack trace atau internal secret. Idempotency key yang sama dengan payload berbeda menghasilkan 409.

## 12. BullMQ dan Redis

| Queue    | Job                     | Prioritas | Fungsi                                                           |
| -------- | ----------------------- | --------- | ---------------------------------------------------------------- |
| email    | send-verification       | P0        | Email verifikasi async                                           |
| orders   | expire-order            | P0        | Delayed job sampai expires_at, validasi status dan release stock |
| payments | reconcile-payment       | P0        | Verifikasi status yang belum pasti atau webhook terlambat        |
| outbox   | dispatch/reconcile      | P0        | Publikasi ulang event dan pemulihan job terlewat                 |
| email    | send-order-confirmation | P1        | Notifikasi order/pembayaran                                      |

Job payload cukup berisi ID/reference, jangan simpan token/password atau data pribadi yang tidak diperlukan. Worker membaca data aktual dari database. Gunakan job ID stabil (misalnya `expire-order-<orderId>`), retry dengan exponential backoff untuk kegagalan transient, dan simpan failed jobs untuk debugging. BullMQ dapat memproses job lebih dari sekali; job ID bukan pengganti idempotency database. Jangan retry kesalahan permanen secara membabi buta. Jadwalkan scan order overdue/outbox secara periodik (misalnya setiap menit). Lindungi dashboard Bull Board jika dipakai. Redis queue memakai persistence yang sesuai dan kebijakan noeviction; pisahkan instance cache/queue jika memungkinkan atau untuk production. Cache tidak boleh menjadi sumber kebenaran transaksi.

Latihan sebelum integrasi: buat producer dan worker sederhana, uji delay 10 detik, simulasi throw/retry, amati status waiting/active/completed/failed, restart worker, lalu uji duplicate processing. Setelah memahami itu, implementasikan expire-order dengan PostgreSQL transaction.

## 13. Frontend requirements

| Area     | Halaman                                                                                                           |
| -------- | ----------------------------------------------------------------------------------------------------------------- |
| Public   | Home/katalog, search, product detail, store detail, login, register, email verification                           |
| Customer | Cart, checkout, payment status, order history/detail, profile, addresses                                          |
| Seller   | Store onboarding, product list/form, stock adjustment, order list/detail, shipment form, dashboard sederhana (P1) |
| Admin    | User list, store list, product moderation, order monitoring, category management                                  |

Desain responsive desktop/mobile, konsisten, sederhana; utamakan shadcn/ui. Sediakan loading, empty, error state, validation, konfirmasi tindakan sensitif, navigasi role-based, serta status order yang mudah dipahami. Jangan menyimpan auth token di localStorage. Lindungi mutasi berbasis cookie terhadap CSRF sesuai arsitektur dan gunakan cookie Secure di HTTPS, HttpOnly, SameSite yang tepat.

## 14. Non-functional requirements

- Security: Argon2, refresh rotation dan revocation, rate limit login/OTP/checkout, least privilege database, secret via env, backend ownership validation, validasi upload jenis/ukuran, query parameterization, verified webhook, audit log tindakan admin, redaksi data sensitif dari log.
- Reliability: transaction, locking/conditional update, idempotent handler, outbox/reconciliation; retry dibatasi dan kegagalan terlihat melalui log.
- Performance: pagination, index, connection pooling yang dikonfigurasi sesuai kapasitas database, hindari N+1, caching opsional. Target lokal awal p95 katalog < 500 ms untuk 20 virtual users pada dataset uji dan lingkungan yang dicatat; bukan SLA production atau klaim hasil aktual.
- Observability: structured logs dengan request ID, order/job reference, status dan error; health check database/Redis internal; tidak mengekspos informasi sensitif.
- Maintainability: modular monolith, lint/typecheck/build, migration, .env.example, README, Swagger dan ADR singkat untuk keputusan penting.
- Deployment: HTTPS, database dan Redis tidak diekspos publik, volume persistent, backup PostgreSQL ke lokasi eksternal dan uji restore bila memungkinkan. Docker/CI dikerjakan setelah flow utama stabil.

## 15. Testing dan acceptance MVP

| Skenario                                      | Hasil yang diharapkan                                           |
| --------------------------------------------- | --------------------------------------------------------------- |
| Seller A mengubah produk Seller B             | Ditolak tanpa perubahan data                                    |
| Customer belum terverifikasi checkout         | Ditolak                                                         |
| 10 request checkout bersamaan untuk satu stok | Maksimal satu reservasi berhasil, stok tidak negatif            |
| Checkout beberapa item, salah satu habis      | Seluruh transaksi rollback                                      |
| Checkout diulang dengan idempotency key sama  | Order yang sama dikembalikan                                    |
| Key sama dengan payload berbeda               | 409 Conflict                                                    |
| Webhook signature invalid atau amount salah   | Tidak mengonfirmasi order; log/review sesuai kasus              |
| Webhook sukses dikirim dua kali               | Stok dikonsumsi dan order dikonfirmasi sekali                   |
| Webhook sukses dan job expiry bersamaan       | Transisi konsisten; status gateway diverifikasi sebelum release |
| Unpaid expired dengan gateway final unpaid    | Reservasi dilepas sekali                                        |
| Gateway status tidak pasti                    | Reservasi dipertahankan dan rekonsiliasi dijadwalkan            |
| Pembayaran terlambat setelah stok dilepas     | Review manual, tidak auto-fulfill                               |
| Worker berhenti/restart atau enqueue gagal    | Outbox/reconciliation memulihkan job; tidak ada perubahan ganda |
| Seller mengirim order unpaid                  | Ditolak                                                         |
| Customer mengakses pesanan orang lain         | Ditolak                                                         |
| Seller mengubah harga setelah checkout        | Snapshot order tidak berubah                                    |
| Cache produk stale                            | Checkout tetap menggunakan harga/stok aktual dari database      |

Unit test untuk kalkulasi dan state transitions; integration/e2e dengan PostgreSQL dan Redis nyata dalam lingkungan test untuk transaksi/locking/queue; sandbox test untuk gateway. Catat hasil aktual setelah pengujian, bukan hasil asumsi.

## 16. Roadmap 30 hari

| Hari  | Fokus dan deliverable                                                   |
| ----- | ----------------------------------------------------------------------- |
| 1–2   | PRD, business flow, ERD, aturan inventory/payment, latihan BullMQ dasar |
| 3–6   | Monorepo, DB migration, auth, email verification, RBAC, halaman auth    |
| 7–10  | Store, kategori, produk, upload, katalog dan halaman seller             |
| 11–14 | Inventory, stock movement, cart, alamat, UI terkait                     |
| 15–18 | Checkout, transaksi, locking, reservasi, idempotency, order UI          |
| 19–22 | Payment sandbox, webhook, expiry, BullMQ, outbox dan reconciliation     |
| 23–24 | Mock shipping, riwayat pesanan dan admin monitoring                     |
| 25–27 | E2E, concurrency test, security review, bug fixing                      |
| 28–30 | Docker/CI, deployment, README, diagram, demo dan evaluasi               |

Target ini ambisius untuk satu orang yang belajar sambil implementasi. Jika tertinggal, tunda semua P1, desain dashboard lanjutan, caching, dan deployment publik. Bila akses sandbox belum tersedia, gunakan mock payment adapter untuk demonstrasi dan tandai integrasi gateway sebagai belum selesai. Jangan mengurangi pengujian konsistensi transaksi untuk mengejar banyak fitur.

## 17. Definition of Done

- Semua P0 yang diklaim selesai memiliki acceptance test yang lulus.
- Demo end-to-end: customer checkout, pembayaran sandbox/mock yang dilabeli, seller fulfillment, customer melihat status selesai.
- Demo order expired dan test concurrent checkout, duplicate webhook, serta lintas toko.
- Repository memiliki README, ERD, diagram arsitektur, setup env, migration/seed dan panduan pengujian.
- CI lint/typecheck/test/build berhasil bila CI diimplementasikan; fitur belum selesai dicatat eksplisit.
- Tidak ada secret di repository; gunakan data dummy untuk demo.
- Pengembang mampu menjelaskan keputusan desain dan trade-off secara mandiri saat interview.

## 18. Keputusan awal dan risiko

- Nama aplikasi belum ditentukan; gunakan Mini Marketplace sementara.
- Marketplace tiga role dipilih; customer dapat merangkap seller. Satu toko per seller dan checkout satu toko per order mengurangi kompleksitas.
- Provider pembayaran belum dikunci; implementasi harus mengikuti dokumentasi resmi provider yang dipilih, termasuk expiry, signature, reference, retry dan status mapping.
- Shipping mock dipilih untuk menghindari biaya dan kebutuhan operasional logistik.
- Settlement, komisi, refund/retur otomatis dan seller payout tidak termasuk MVP sehingga sistem bukan marketplace siap produksi.
- PostgreSQL adalah sumber kebenaran. Redis/BullMQ membantu asynchronous processing, bukan pengganti transaksi atau constraints.
- Rencana 30 hari adalah target belajar, bukan jaminan penyelesaian. Prioritaskan alur checkout dan correctness.
