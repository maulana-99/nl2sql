# 🚀 NL2SQL - Natural Language to SQL Converter

## 📋 Apa Itu NL2SQL?

Aplikasi web yang mengubah pertanyaan bahasa Indonesia menjadi query SQL dan mengeksekusinya secara otomatis. Cocok untuk pengguna yang tidak familiar dengan SQL.

### ✨ Fitur Utama
- 🔤 Input dalam bahasa Indonesia
- 🎯 Mendukung SELECT, INSERT, UPDATE, DELETE
- 🗄️ Terintegrasi dengan PostgreSQL
- 🤖 Menggunakan AI untuk konversi bahasa natural ke SQL
- 📊 Hasil query ditampilkan dalam tabel

## 🗄️ Database Schema

Aplikasi menggunakan 7 tabel utama:

| Tabel | Kolom |
|-------|-------|
| **users** | id, name, email, password, role |
| **customers** | id, name, phone, email |
| **categories** | id, name |
| **products** | id, name, category_id, price, stock |
| **orders** | id, user_id, customer_id, order_date, total_amount, status |
| **order_items** | id, order_id, product_id, quantity, unit_price, subtotal |
| **payments** | id, order_id, payment_method, paid_amount, paid_at |

## 🛠️ Teknologi

- **Frontend**: Next.js 15, React 19, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, PostgreSQL
- **AI**: Replicate API dengan Granite Model

## 🚀 Cara Menjalankan

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Environment
Buat file `.env.local`:
```env
DATABASE_URL=postgresql://username:password@localhost:5432/database_name
REPLICATE_API_TOKEN=your_replicate_api_token
GRANITE_MODEL_VERSION=your_granite_model_version
```

### 3. Jalankan Server
```bash
npm run dev
```

Aplikasi akan berjalan di `http://localhost:3000`

## 💡 Cara Penggunaan

### Input Pertanyaan
Masukkan pertanyaan dalam bahasa Indonesia:
- "Tampilkan semua produk"
- "Cari produk dengan harga di atas 100000"
- "Tambah produk baru dengan nama 'Laptop Gaming'"
- "Update stok produk dengan id 1 menjadi 50"

### Hasil
- **SELECT**: Menampilkan hasil dalam tabel
- **INSERT/UPDATE/DELETE**: Menampilkan jumlah baris terpengaruh

## 📝 Contoh Penggunaan

| Input | SQL Generated |
|-------|---------------|
| "Tampilkan semua produk" | `SELECT * FROM products` |
| "Cari produk dengan harga di atas 50000" | `SELECT * FROM products WHERE price > 50000` |
| "Tambah produk baru dengan nama 'Smartphone'" | `INSERT INTO products (name) VALUES ('Smartphone')` |
| "Update stok produk dengan id 1 menjadi 50" | `UPDATE products SET stock = 50 WHERE id = 1` |

## 🧠 Bagaimana AI Bekerja

1. **Input** → Pertanyaan bahasa Indonesia
2. **AI Processing** → Granite model mengkonversi ke SQL
3. **Database** → Query dieksekusi di PostgreSQL
4. **Output** → Hasil ditampilkan di frontend

## 🎯 Learning Outcomes

Project ini mendemonstrasikan:
- Full-stack development (Next.js, React, TypeScript)
- Database management (PostgreSQL)
- AI/ML integration (Replicate API)
- API development
- Modern UI/UX design

## 👨‍💻 Author

This is my mini capstone project.

---