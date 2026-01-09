# Chart of Accounts (COA) Structure

## 📊 Apa itu COA?

**Chart of Accounts (COA)** atau **Bagan Akun** adalah daftar sistematis dari semua akun yang digunakan dalam sistem akuntansi perusahaan.

## 🌳 Struktur Hierarki COA

COA menggunakan struktur **tree/hierarki** dengan 3 level:

### Level 1: Header Account (Parent)
Kategori utama, tidak bisa digunakan untuk transaksi
```
1-1000 Aset Lancar
2-1000 Liabilitas Jangka Pendek
3-1000 Modal
```

### Level 2: Sub-Header Account
Sub-kategori, bisa punya children lagi
```
1-1100 Kas & Setara Kas
1-1200 Piutang
1-1300 Persediaan
```

### Level 3: Detail Account (Leaf)
Akun detail untuk transaksi
```
1-1101 Kas Kecil
1-1102 Kas di Tangan
1-1103 Kas di Bank BCA
1-1104 Kas di Bank Mandiri
```

## 📋 Struktur COA Standar Indonesia

### 1. ASET (1-xxxx)

#### 1.1 Aset Lancar (1-1xxx)
```
1-1000 Aset Lancar (Header)
  1-1100 Kas & Setara Kas
    1-1101 Kas Kecil
    1-1102 Kas di Tangan
    1-1103 Kas di Bank BCA
    1-1104 Kas di Bank Mandiri
    1-1105 Deposito
  
  1-1200 Piutang
    1-1201 Piutang Usaha
    1-1202 Piutang Karyawan
    1-1203 Piutang Lain-lain
    1-1204 Cadangan Kerugian Piutang
  
  1-1300 Persediaan
    1-1301 Persediaan Barang Jadi
    1-1302 Persediaan Bahan Baku
    1-1303 Persediaan Barang Dalam Proses
  
  1-1400 Biaya Dibayar Dimuka
    1-1401 Sewa Dibayar Dimuka
    1-1402 Asuransi Dibayar Dimuka
```

#### 1.2 Aset Tetap (1-2xxx)
```
1-2000 Aset Tetap (Header)
  1-2100 Tanah
    1-2101 Tanah Kantor
    1-2102 Tanah Pabrik
  
  1-2200 Bangunan
    1-2201 Bangunan Kantor
    1-2202 Bangunan Pabrik
    1-2203 Akumulasi Penyusutan Bangunan
  
  1-2300 Kendaraan
    1-2301 Kendaraan Operasional
    1-2302 Akumulasi Penyusutan Kendaraan
  
  1-2400 Peralatan
    1-2401 Peralatan Kantor
    1-2402 Peralatan Pabrik
    1-2403 Akumulasi Penyusutan Peralatan
```

### 2. LIABILITAS (2-xxxx)

#### 2.1 Liabilitas Jangka Pendek (2-1xxx)
```
2-1000 Liabilitas Jangka Pendek (Header)
  2-1100 Hutang Usaha
    2-1101 Hutang Supplier
    2-1102 Hutang Lain-lain
  
  2-1200 Hutang Pajak
    2-1201 Hutang PPh 21
    2-1202 Hutang PPh 23
    2-1203 Hutang PPN
  
  2-1300 Hutang Gaji & Upah
    2-1301 Hutang Gaji
    2-1302 Hutang Bonus
    2-1303 Hutang THR
```

#### 2.2 Liabilitas Jangka Panjang (2-2xxx)
```
2-2000 Liabilitas Jangka Panjang (Header)
  2-2100 Hutang Bank
    2-2101 Hutang Bank BCA
    2-2102 Hutang Bank Mandiri
  
  2-2200 Hutang Obligasi
    2-2201 Obligasi Jangka Panjang
```

### 3. EKUITAS (3-xxxx)
```
3-1000 Ekuitas (Header)
  3-1100 Modal
    3-1101 Modal Disetor
    3-1102 Modal Tambahan
  
  3-1200 Laba Ditahan
    3-1201 Laba Ditahan Tahun Berjalan
    3-1202 Laba Ditahan Tahun Lalu
  
  3-1300 Dividen
    3-1301 Dividen Dibayar
```

### 4. PENDAPATAN (4-xxxx)
```
4-1000 Pendapatan (Header)
  4-1100 Pendapatan Usaha
    4-1101 Pendapatan Penjualan Produk A
    4-1102 Pendapatan Penjualan Produk B
    4-1103 Pendapatan Jasa
  
  4-1200 Pendapatan Lain-lain
    4-1201 Pendapatan Bunga
    4-1202 Pendapatan Sewa
    4-1203 Keuntungan Penjualan Aset
```

### 5. BEBAN (5-xxxx)

#### 5.1 Beban Operasional (5-1xxx)
```
5-1000 Beban Operasional (Header)
  5-1100 Beban Penjualan
    5-1101 Beban Gaji Sales
    5-1102 Beban Komisi
    5-1103 Beban Iklan & Promosi
    5-1104 Beban Transportasi Penjualan
  
  5-1200 Beban Administrasi & Umum
    5-1201 Beban Gaji Karyawan
    5-1202 Beban Sewa Kantor
    5-1203 Beban Listrik & Air
    5-1204 Beban Telepon & Internet
    5-1205 Beban Perlengkapan Kantor
    5-1206 Beban Penyusutan
    5-1207 Beban Asuransi
```

#### 5.2 Beban Non-Operasional (5-2xxx)
```
5-2000 Beban Non-Operasional (Header)
  5-2100 Beban Keuangan
    5-2101 Beban Bunga Bank
    5-2102 Beban Administrasi Bank
  
  5-2200 Beban Lain-lain
    5-2201 Kerugian Penjualan Aset
    5-2202 Beban Denda
```

## 🎯 Aturan Penamaan Kode Akun

### Format: `X-YYYY`
- **X** = Tipe Akun (1=Aset, 2=Liabilitas, 3=Ekuitas, 4=Pendapatan, 5=Beban)
- **YYYY** = Nomor Urut (4 digit)

### Contoh Hierarki:
```
1-1000    → Header (Level 1)
1-1100    → Sub-Header (Level 2)
1-1101    → Detail (Level 3)
1-1101-01 → Detail per Cabang (Level 4) - Optional
```

## 💡 Best Practices

### 1. **Konsistensi Kode**
- Gunakan format yang sama untuk semua akun
- Sisakan gap untuk akun baru (1-1101, 1-1102, ... 1-1110)

### 2. **Hierarki yang Jelas**
- Header account: Tidak bisa digunakan untuk transaksi
- Detail account: Untuk transaksi sehari-hari

### 3. **Naming Convention**
- Jelas dan deskriptif
- Hindari singkatan yang ambigu
- Konsisten dengan standar akuntansi

### 4. **Multi-Branch Support**
```
1-1103 Kas di Bank (Parent)
  1-1103-JKT Kas Bank - Jakarta
  1-1103-BDG Kas Bank - Bandung
  1-1103-SBY Kas Bank - Surabaya
```

## 🔧 Fitur COA di Aplikasi

### 1. **Tree View** 🌳
- Tampilan hierarki dengan expand/collapse
- Visual indentasi per level
- Icon folder untuk header, file untuk detail

### 2. **Table View** 📊
- Tampilan flat/list
- Sortable dan filterable
- Export ke Excel

### 3. **Search & Filter**
- Cari berdasarkan kode atau nama
- Filter by account type
- Filter by branch

### 4. **CRUD Operations**
- Create: Pilih parent account
- Update: Edit kode, nama, type
- Delete: Hanya jika tidak ada transaksi
- Move: Pindah parent account

## 📚 Resources

- [Standar Akuntansi Keuangan (SAK)](https://iaiglobal.or.id/)
- [Pedoman Standar Akuntansi Pemerintahan (PSAP)](https://www.djpk.kemenkeu.go.id/)
- [Chart of Accounts Best Practices](https://www.accountingtools.com/articles/chart-of-accounts.html)
