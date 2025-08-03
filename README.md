# 🚀 NL2SQL - Natural Language to SQL Converter

## 📋 Overview

**NL2SQL** adalah aplikasi web yang mengubah pertanyaan dalam bahasa natural (Indonesia) menjadi query SQL dan mengeksekusinya secara otomatis. Aplikasi ini dirancang untuk memudahkan pengguna yang tidak familiar dengan SQL untuk berinteraksi dengan database menggunakan bahasa sehari-hari.

### ✨ Fitur Utama

- 🔤 **Natural Language Processing**: Input dalam bahasa Indonesia
- 🎯 **CRUD Operations**: Mendukung operasi SELECT, INSERT, UPDATE, DELETE
- 🗄️ **Database Integration**: Terintegrasi dengan PostgreSQL
- 🤖 **AI-Powered**: Menggunakan model AI untuk konversi bahasa natural ke SQL
- 📊 **Real-time Results**: Menampilkan hasil query dalam format tabel
- 🔍 **Schema Viewer**: Melihat struktur database dengan mudah

## 🏗️ Arsitektur Sistem

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Backend       │    │   Database      │
│   (Next.js)     │◄──►│   (API Routes)  │◄──►│   (PostgreSQL)  │
│                 │    │                 │    │                 │
│ - React UI      │    │ - NL2SQL API    │    │ - Users         │
│ - Tailwind CSS  │    │ - AI Integration│    │ - Products      │
│ - TypeScript    │    │ - DB Connection │    │ - Orders        │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                              │
                              ▼
                       ┌─────────────────┐
                       │   AI Service    │
                       │   (Replicate)   │
                       │                 │
                       │ - Granite Model │
                       │ - NL to SQL    │
                       └─────────────────┘
```

## 🗄️ Database Schema

Aplikasi menggunakan database PostgreSQL dengan 7 tabel utama:

### 📊 Struktur Tabel

| Tabel | Kolom | Deskripsi |
|-------|-------|-----------|
| **users** | id, name, email, password, role | Data pengguna sistem |
| **customers** | id, name, phone, email | Data pelanggan |
| **categories** | id, name | Kategori produk |
| **products** | id, name, category_id, price, stock | Data produk |
| **orders** | id, user_id, customer_id, order_date, total_amount, status | Data pesanan |
| **order_items** | id, order_id, product_id, quantity, unit_price, subtotal | Item dalam pesanan |
| **payments** | id, order_id, payment_method, paid_amount, paid_at | Data pembayaran |

## 🛠️ Teknologi yang Digunakan

### Frontend
- **Next.js 15** - React framework dengan App Router
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling framework
- **Radix UI** - Component library

### Backend
- **Next.js API Routes** - Server-side API
- **PostgreSQL** - Database
- **pg** - PostgreSQL client

### AI/ML
- **Replicate API** - AI model hosting
- **Granite Model** - Natural language to SQL conversion
- **Axios** - HTTP client

## 🚀 Cara Menjalankan Project

### Prerequisites
- Node.js 18+ 
- PostgreSQL database
- Replicate API token

### 1. Clone Repository
```bash
git clone <repository-url>
cd nl2sql
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup Environment Variables
Buat file `.env.local` berdasarkan `EXAMPLE.env`:

```env
DATABASE_URL=postgresql://username:password@localhost:5432/database_name
REPLICATE_API_TOKEN=your_replicate_api_token
GRANITE_MODEL_VERSION=your_granite_model_version
```

### 4. Setup Database
Pastikan PostgreSQL sudah terinstall dan buat database sesuai dengan `DATABASE_URL`.

### 5. Jalankan Development Server
```bash
npm run dev
```

Aplikasi akan berjalan di `http://localhost:3000`

## 💡 Cara Penggunaan

### 1. Input Pertanyaan
Masukkan pertanyaan dalam bahasa Indonesia di kolom input. Contoh:
- "Tampilkan semua produk"
- "Cari produk dengan harga di atas 100000"
- "Tampilkan pesanan yang belum dibayar"
- "Tambah produk baru dengan nama 'Laptop Gaming'"

### 2. Lihat Schema Database
Klik tombol "Lihat Schema" untuk melihat struktur database yang tersedia.

### 3. Hasil Query
- **SELECT queries**: Menampilkan hasil dalam format tabel
- **Write queries**: Menampilkan jumlah baris yang terpengaruh

## 🔧 API Endpoints

### POST `/api/nl2sql`
Mengkonversi pertanyaan natural language menjadi SQL dan mengeksekusinya.

**Request Body:**
```json
{
  "question": "Tampilkan semua produk"
}
```

**Response:**
```json
{
  "type": "select",
  "sql": "SELECT * FROM products",
  "rows": [...]
}
```

## 🧠 Bagaimana AI Bekerja

### 1. Input Processing
Pertanyaan dalam bahasa Indonesia diterima melalui frontend.

### 2. AI Translation
Menggunakan Granite model melalui Replicate API untuk mengkonversi natural language ke SQL.

### 3. Context Injection
AI model diberi context schema database untuk menghasilkan query yang akurat.

### 4. Query Execution
SQL yang dihasilkan dieksekusi di database PostgreSQL.

### 5. Result Display
Hasil ditampilkan dalam format yang user-friendly.

## 📝 Contoh Penggunaan

### Query SELECT
**Input:** "Tampilkan semua produk dengan harga di atas 50000"
**SQL Generated:** `SELECT * FROM products WHERE price > 50000`

### Query INSERT
**Input:** "Tambah produk baru dengan nama 'Smartphone' dan harga 1500000"
**SQL Generated:** `INSERT INTO products (name, price) VALUES ('Smartphone', 1500000)`

### Query UPDATE
**Input:** "Update stok produk dengan id 1 menjadi 50"
**SQL Generated:** `UPDATE products SET stock = 50 WHERE id = 1`

### Query DELETE
**Input:** "Hapus produk dengan id 5"
**SQL Generated:** `DELETE FROM products WHERE id = 5`

## 🔒 Keamanan

- Input validation untuk mencegah SQL injection
- Error handling yang comprehensive
- Environment variables untuk sensitive data
- Prepared statements melalui pg client

## 🧪 Testing

```bash
# Linting
npm run lint

# Build untuk production
npm run build

# Start production server
npm start
```

## 📊 Performance

- **Response Time**: ~3-5 detik (tergantung AI model)
- **Database**: Optimized queries dengan proper indexing
- **Frontend**: Server-side rendering dengan Next.js
- **Caching**: Built-in Next.js caching mechanisms

## 🤝 Contributing

1. Fork repository
2. Buat feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

## 📄 License

Project ini dibuat untuk mini capstone project bootcamp. 

## 👨‍💻 Author

Dibuat dengan ❤️ untuk mini capstone project bootcamp.

---

## 🎯 Learning Outcomes

Project ini mendemonstrasikan pemahaman dalam:

- **Full-stack Development**: Next.js, React, TypeScript
- **Database Management**: PostgreSQL, SQL queries
- **AI/ML Integration**: API integration, natural language processing
- **API Development**: RESTful APIs, error handling
- **UI/UX Design**: Modern, responsive interface
- **DevOps**: Environment management, deployment

## 🚀 Deployment

Project ini dapat di-deploy ke:
- **Vercel** (recommended untuk Next.js)
- **Railway**
- **Heroku**
- **DigitalOcean App Platform**

Pastikan untuk setup environment variables di platform deployment.
