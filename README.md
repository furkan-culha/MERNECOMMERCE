# 🛒 MERN E-Commerce Platformu

**MongoDB**, **Express.js**, **React** ve **Node.js** ile inşa edilmiş tam özellikli bir e-ticaret uygulaması. Bu platform ürün yönetimi, kullanıcı kimlik doğrulaması, alışveriş sepeti ve yönetici özellikleriyle tam bir çevrimiçi alışveriş deneyimi sunar.

## Ekran Görüntüsü

![](./ecom.gif)

## ✨ Özellikler

- **Kullanıcı Kimlik Doğrulaması** - JWT token'ları ile güvenli giriş/kayıt
- **Şifre Sıfırlama** - E-posta tabanlı şifre kurtarma işlevi
- **Ürün Kataloğu** - Gelişmiş filtreleme ile ürünleri tarayın ve arayın
- **Alışveriş Sepeti** - Redux durum yönetimiyle sepet öğelerini ekleyin, silin ve yönetin
- **Ürün Detayları** - Detaylı ürün bilgilerini ve yorumları görün
- **Kullanıcı Profili** - Kullanıcı hesabını yönetin ve sipariş geçmişini görüntüleyin
- **Yönetici Paneli** - Ürünleri ekleyin, düzenleyin ve silin
- **Duyarlı Tasarım** - Tailwind CSS ile mobil uyumlu arayüz
- **Görüntü Yüklemesi** - Ürün görüntüleri için Cloudinary entegrasyonu

## 🛠️ Teknoloji Yığını

### Frontend
- **React 19** - UI kütüphanesi
- **Vite** - Derleme aracı ve geliştirme sunucusu
- **Redux Toolkit** - Durum yönetimi
- **React Router DOM** - İstemci tarafı yönlendirme
- **Tailwind CSS** - Yardımcı-programı-ilk CSS çerçevesi
- **React Slick** - Resim döngüsü bileşeni
- **React Paginate** - Sayfalama bileşeni
- **React Icons** - İkon kütüphanesi

### Backend
- **Node.js** - Çalışma zamanı ortamı
- **Express.js** - Web çerçevesi
- **MongoDB** - NoSQL veritabanı
- **Mongoose** - ODM (Nesne Veri Modelleme)
- **JWT** - Kimlik doğrulama token'ları
- **Bcryptjs** - Parola şifreleme
- **Cloudinary** - Görüntü hosting hizmeti
- **Nodemailer** - E-posta gönderimi
- **CORS** - Kaynaklar arası kaynak paylaşımı
- **Validator** - Veri doğrulaması

## 📁 Proje Yapısı

```
MERN_E-COMMERCE/
├── backend/
│   ├── config/
│   │   └── db.js                 # Veritabanı konfigürasyonu
│   ├── controllers/
│   │   ├── product.js            # Ürün mantığı
│   │   └── user.js               # Kullanıcı mantığı
│   ├── middleware/
│   │   └── auth.js               # Kimlik doğrulama ara yazılımı
│   ├── models/
│   │   ├── product.js            # Ürün şeması
│   │   └── user.js               # Kullanıcı şeması
│   ├── routes/
│   │   ├── product.js            # Ürün rotaları
│   │   └── user.js               # Kullanıcı rotaları
│   ├── utils/
│   │   └── productFilter.js      # Ürün filtreleme yardımcısı
│   ├── index.js                  # Sunucu giriş noktası
│   └── package.json
│
├── frontend/
│   ├── public/                   # Statik varlıklar
│   ├── src/
│   │   ├── components/           # Yeniden kullanılabilir bileşenler
│   │   │   ├── Button.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── Modal.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── layout/               # Düzen bileşenleri
│   │   │   ├── Filter.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── Header.jsx
│   │   ├── pages/                # Sayfa bileşenleri
│   │   │   ├── Admin.jsx
│   │   │   ├── Auth.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── Detail.jsx
│   │   │   ├── ForgotPassword.jsx
│   │   │   ├── Home.jsx
│   │   │   ├── Products.jsx
│   │   │   ├── Profile.jsx
│   │   │   └── ResetPassword.jsx
│   │   ├── redux/                # Redux mağazası ve dilimleri
│   │   │   ├── cartSlice.js
│   │   │   ├── generalSlice.js
│   │   │   ├── productSlice.js
│   │   │   ├── store.js
│   │   │   └── userSlice.js
│   │   ├── utils/                # Yardımcı işlevler
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── vite.config.js
│   ├── eslint.config.js
│   ├── index.html
│   └── package.json
│
└── README.md
```

## 🚀 Başlarken

### Ön Gereksinimler

- Node.js (v14 veya daha yüksek)
- npm veya yarn
- MongoDB
- Cloudinary hesabı (resim yüklemeleri için)
- SMTP hizmeti (e-posta işlevselliği için)

### Kurulum

1. **Depoyu klonlayın**
```bash
git clone https://github.com/furkan-culha/MERNECOMMERCE.git
cd MERN_E-COMMERCE
```

2. **Backend Kurulumu**
```bash
cd backend
npm install
```

3. **Frontend Kurulumu**
```bash
cd ../frontend
npm install
```

## 🔧 Konfigürasyon

### Backend Ortam Değişkenleri

`backend` klasöründe bir `.env` dosyası oluşturun:

```env
# Veritabanı
MONGODB_URI=mongodb_baglanti_stringiniz

# JWT
JWT_SECRET=jwt_gizli_anahtariniz
JWT_EXPIRE=7d

# E-posta Servisi
SMTP_HOST=smtp_host_adresi
SMTP_PORT=smtp_portu
SMTP_USER=email@example.com
SMTP_PASS=email_sifreniz

# Cloudinary
CLOUDINARY_NAME=cloudinary_adi
CLOUDINARY_API_KEY=api_anahtariniz
CLOUDINARY_API_SECRET=API_sirriniz

# Sunucu
PORT=5000
NODE_ENV=development
```

### Frontend Ortam Değişkenleri

`frontend` klasöründe bir `.env` dosyası oluşturun:

```env
VITE_API_URL=http://localhost:5000
```

## 📦 Uygulamayı Çalıştırma

### Backend

```bash
cd backend
npm start
```

Backend sunucusu `http://localhost:4000` adresinde başlayacaktır

### Frontend

```bash
cd frontend
npm run dev
```

Frontend `http://localhost:5173` adresinde kullanılabilir olacaktır

## 📚 API Dokumentasyonu

### Kullanıcı Rotaları
- `POST /api/users/register` - Yeni kullanıcı kaydedin
- `POST /api/users/login` - Kullanıcı girişi
- `GET /api/users/profile` - Kullanıcı profilini alın (Korumalı)
- `PUT /api/users/profile` - Kullanıcı profilini güncelle (Korumalı)
- `POST /api/users/forgot-password` - Şifre sıfırlama isteği
- `POST /api/users/reset-password` - Token ile şifreyi sıfırla

### Ürün Rotaları
- `GET /api/products` - Filtreleme ile tüm ürünleri alın
- `GET /api/products/:id` - Kimliğe göre ürün alın
- `POST /api/products` - Ürün oluştur (Yalnızca Yönetici)
- `PUT /api/products/:id` - Ürünü güncelle (Yalnızca Yönetici)
- `DELETE /api/products/:id` - Ürünü sil (Yalnızca Yönetici)

## 🔐 Kimlik Doğrulama

Uygulama, kimlik doğrulama için JWT (JSON Web Token'lar) kullanır. Başarılı girişten sonra, bir token Redux mağazasında saklanır ve kimliği doğrulanmış istekler yapmak için kullanılabilir.

## 📱 Duyarlı Tasarım

Uygulama Tailwind CSS ile oluşturulmuş ve aşağıdakiler arasında tamamen duyarlıdır:
- Masaüstü cihazları
- Tablet cihazları
- Mobil telefonlar

## 🎨 Bileşenler

### Temel Bileşenler

- **ProductCard** - Bireysel ürün bilgilerini görüntüler
- **Filter** - Gelişmiş ürün filtreleme seçenekleri
- **Modal** - Yeniden kullanılabilir modal bileşeni
- **ProtectedRoute** - Kimliği doğrulanmış sayfaların rota koruması
- **Input** - Yeniden kullanılabilir giriş bileşeni
- **Button** - Yeniden kullanılabilir düğme bileşeni

## 📝 Komut Dosyaları

### Frontend Komut Dosyaları
```bash
npm run dev      # Geliştirme sunucusunu başlat
npm run build    # Üretim için derle
npm run preview  # Üretim derlemesini önizle
npm run lint     # ESLint'i çalıştır
```

### Backend Komut Dosyaları
```bash
npm start        # Sunucuyu nodemon ile başlat
```

## 🚨 Hata İşleme

Uygulama kapsamlı hata işlemesi içerir:
- Hem istemci hem de sunucu tarafında form doğrulaması
- JWT token doğrulaması
- Veritabanı hata işlemesi
- Dosya yükleme hata işlemesi

## 📧 İletişim & Destek

Sorular veya sorunlar için lütfen GitHub'da bir sorun açın veya geliştirme ekibiyle iletişime geçin.

## 📄 Lisans

Bu proje ISC Lisansı altında lisanslanmıştır - ayrıntılar için LİSANS dosyasına bakın.

## 🤝 Katkı Sağlama

Katkılar hoştur! Lütfen bir Pull Request göndermekten çekinmeyin.

1. Depoyu fork edin
2. Özellik dalınızı oluşturun (`git checkout -b feature/HarikaÖzellik`)
3. Değişikliklerinizi commit edin (`git commit -m 'Harika özellik ekle'`)
4. Dalı push edin (`git push origin feature/HarikaÖzellik`)
5. Bir Pull Request açın

---

**Mutlu Kodlamalar! 🎉**
