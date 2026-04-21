# 🧪 PeduliBaik.id — Playwright Test Suite

Test suite ini dibuat sebagai latihan Playwright E2E Testing untuk website [pedulibaik.id](https://pedulibaik.id).

---

## 📁 Struktur File

```
tests/pedulibaik/
├── homepage.spec.ts         # TC-01 s/d TC-05 | Homepage & Navigasi
├── search.spec.ts           # TC-06 s/d TC-09 | Fitur Pencarian
├── kampanye.spec.ts         # TC-10 s/d TC-16 | Kampanye & Program Donasi
├── kalkulator-zakat.spec.ts # TC-17 s/d TC-20 | Kalkulator Zakat
├── profil-auth.spec.ts      # TC-21 s/d TC-23 | Profil & Autentikasi
├── zakat-responsif.spec.ts  # TC-24 s/d TC-28 | Halaman Zakat & Responsivitas
└── README.md                # Dokumentasi ini
```

---

## 📋 Daftar Test Case

| File | TC# | Deskripsi | Priority |
|------|-----|-----------|----------|
| homepage.spec.ts | TC-01 | Homepage berhasil dimuat | 🔴 High |
| homepage.spec.ts | TC-02 | Banner carousel tampil | 🟡 Medium |
| homepage.spec.ts | TC-03 | Bottom nav tampil | 🔴 High |
| homepage.spec.ts | TC-04 | Klik menu Zakat → navigasi | 🔴 High |
| homepage.spec.ts | TC-05 | Section program tampil | 🟡 Medium |
| search.spec.ts | TC-06 | Ikon search → input muncul | 🔴 High |
| search.spec.ts | TC-07 | Keyword valid → hasil tampil | 🔴 High |
| search.spec.ts | TC-08 | Keyword tidak ada → tidak crash | 🟡 Medium |
| search.spec.ts | TC-09 | Search kosong → tidak crash | 🟢 Low |
| kampanye.spec.ts | TC-10 | Kategori program tampil | 🔴 High |
| kampanye.spec.ts | TC-11 | Klik kategori Zakat → filter | 🔴 High |
| kampanye.spec.ts | TC-12 | Card kampanye ada teks | 🟡 Medium |
| kampanye.spec.ts | TC-13 | Klik card → halaman detail | 🔴 High |
| kampanye.spec.ts | TC-14 | Detail kampanye ada heading | 🔴 High |
| kampanye.spec.ts | TC-15 | Tombol "Bantu Sekarang" ada | 🔴 High |
| kampanye.spec.ts | TC-16 | Tab info terbaru bisa diklik | 🟡 Medium |
| kalkulator-zakat.spec.ts | TC-17 | Halaman kalkulator dimuat | 🔴 High |
| kalkulator-zakat.spec.ts | TC-18 | Input valid → hasil tampil | 🔴 High |
| kalkulator-zakat.spec.ts | TC-19 | Input 0 → tidak crash | 🟡 Medium |
| kalkulator-zakat.spec.ts | TC-20 | Input huruf → ditolak | 🟡 Medium |
| profil-auth.spec.ts | TC-21 | Halaman profil dimuat | 🔴 High |
| profil-auth.spec.ts | TC-22 | Tombol login tampil | 🔴 High |
| profil-auth.spec.ts | TC-23 | Donasi tanpa login → redirect | 🟡 Medium |
| zakat-responsif.spec.ts | TC-24 | Halaman Zakat dimuat | 🔴 High |
| zakat-responsif.spec.ts | TC-25 | Filter di halaman Zakat | 🟡 Medium |
| zakat-responsif.spec.ts | TC-26 | Mobile 375x812 tidak rusak | 🟡 Medium |
| zakat-responsif.spec.ts | TC-27 | Tablet 768x1024 tidak rusak | 🟢 Low |
| zakat-responsif.spec.ts | TC-28 | Floating button tampil | 🟢 Low |

---

## 🚀 Cara Menjalankan Test

### Jalankan SEMUA test PeduliBaik
```bash
npx playwright test tests/pedulibaik/
```

### Jalankan 1 file test saja
```bash
npx playwright test tests/pedulibaik/homepage.spec.ts
```

### Jalankan test tertentu saja (by name)
```bash
npx playwright test tests/pedulibaik/ --grep "TC-01"
```

### Jalankan dengan browser visible (headed mode)
```bash
npx playwright test tests/pedulibaik/ --headed
```

### Jalankan di browser tertentu
```bash
npx playwright test tests/pedulibaik/ --project=chromium
```

### Lihat HTML Report hasil test
```bash
npx playwright show-report
```

---

## 💡 Konsep Playwright yang Dipelajari

| Konsep | Digunakan di TC |
|--------|----------------|
| `page.goto()` | Semua test |
| `page.waitForLoadState()` | Semua test |
| `expect(page).toHaveURL()` | TC-01, 04, 11, 17, 21, 24 |
| `expect(page).toHaveTitle()` | TC-01, 17 |
| `page.locator()` | TC-03, 10, 12, 13 |
| `page.getByText()` | TC-03, 05, 15, 16, 22 |
| `element.click()` | TC-04, 11, 13, 15, 16, 25 |
| `element.fill()` | TC-18, 19, 20 |
| `element.inputValue()` | TC-20 |
| `element.isVisible()` | TC-06, 07, 15 |
| `element.count()` | TC-03, 10, 25 |
| `page.setViewportSize()` | TC-26, 27 |
| `page.evaluate()` | TC-26 |
| `test.skip()` | TC-14, 15, 16, 20 |
| `page.waitForTimeout()` | TC-06, 18, 19 |
