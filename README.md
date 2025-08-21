# 🍽️ Pawon - Resto PWA

[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](https://opensource.org/licenses/ISC)
[![Node.js CI](https://img.shields.io/badge/Node.js-14%2B-green)](https://nodejs.org/)
[![PWA](https://img.shields.io/badge/PWA-Ready-orange)](https://web.dev/progressive-web-apps/)

**Pawon** adalah Progressive Web Application (PWA) untuk katalog restoran yang memungkinkan pengguna untuk menjelajahi, mencari, dan menyimpan restoran favorit mereka. Aplikasi ini dibangun dengan teknologi modern dan mengikuti best practices untuk performa dan user experience yang optimal.

## ✨ Fitur Utama

- 🏠 **Homepage dengan Daftar Restoran** - Menampilkan katalog restoran dengan gambar dan rating
- 🔍 **Pencarian Restoran** - Cari restoran berdasarkan nama atau kategori
- 📱 **Progressive Web App** - Dapat diinstal dan bekerja offline
- ❤️ **Favorit Restoran** - Simpan dan kelola restoran favorit
- 📊 **Detail Restoran** - Informasi lengkap termasuk menu dan review
- 🌐 **Responsive Design** - Optimal di semua ukuran layar
- ⚡ **Lazy Loading** - Optimasi loading gambar untuk performa terbaik
- 🔄 **Service Worker** - Caching dan offline functionality

## 🛠️ Teknologi yang Digunakan

### Frontend
- **Vanilla JavaScript** - Core application logic
- **CSS3** - Styling dan responsive design
- **HTML5** - Structure dan semantic markup

### Build Tools & Bundling
- **Webpack 5** - Module bundler dan build optimization
- **Babel** - JavaScript transpilation
- **ESLint** - Code linting dan quality assurance

### PWA & Performance
- **Workbox** - Service worker dan caching strategies
- **Lazysizes** - Lazy loading untuk gambar
- **IndexedDB (IDB)** - Local storage untuk data offline

### Testing
- **Jest** - Unit testing framework
- **CodeceptJS** - End-to-end testing
- **Playwright/Puppeteer** - Browser automation untuk e2e tests

### Development Tools
- **Webpack Dev Server** - Development server dengan hot reload
- **HTTP Server** - Production serving
- **Sharp** - Image optimization

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 atau lebih baru)
- npm atau yarn

### Installation

1. **Clone repository**
   ```bash
   git clone <repository-url>
   cd pawon-resto-pwa
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run start-dev
   ```

4. **Open browser**
   ```
   http://localhost:8080
   ```

## 📋 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run start-dev` | Start development server dengan hot reload |
| `npm run build` | Build aplikasi untuk production |
| `npm run serve` | Serve production build |
| `npm test` | Run unit tests |
| `npm run test:watch` | Run tests dalam watch mode |
| `npm run e2e` | Run end-to-end tests |
| `npm run build-image` | Optimize images menggunakan Sharp |

## 📁 Struktur Proyek

```
pawon-resto-pwa/
├── src/
│   ├── public/
│   │   ├── app.webmanifest    # PWA manifest
│   │   ├── icon/              # App icons
│   │   └── images/            # Static images
│   ├── scripts/
│   │   ├── index.js           # Entry point
│   │   ├── sw.js              # Service worker
│   │   ├── data/              # Data management
│   │   ├── globals/           # Global configurations
│   │   ├── routes/            # Routing logic
│   │   ├── utils/             # Utility functions
│   │   └── views/             # View components
│   ├── styles/
│   │   ├── main.css           # Main styles
│   │   ├── responsive.css     # Responsive styles
│   │   ├── home.css           # Homepage styles
│   │   └── detail.css         # Detail page styles
│   └── templates/
│       └── index.html         # HTML template
├── tests/                     # Unit tests
├── specs/                     # Jasmine specs
├── e2e/                       # End-to-end tests
└── webpack config files
```

## 🧪 Testing

### Unit Tests
```bash
# Run all tests
npm test

# Run tests dengan watch mode
npm run test:watch
```

### End-to-End Tests
```bash
# Run e2e tests
npm run e2e
```

## 🏗️ Building for Production

1. **Create production build**
   ```bash
   npm run build
   ```

2. **Serve production build**
   ```bash
   npm run serve
   ```

Build akan tersimpan di folder `dist/` dengan optimasi penuh:
- Minified JavaScript dan CSS
- Optimized images
- Service worker untuk caching
- PWA manifest

## 📱 PWA Features

- **Installable** - Dapat diinstall sebagai aplikasi native
- **Offline Support** - Bekerja tanpa koneksi internet
- **Background Sync** - Sinkronisasi data ketika online
- **Push Notifications** - Notifikasi untuk update terbaru
- **App Shell Architecture** - Loading cepat dengan caching

## 🔧 Configuration

### Webpack
- `webpack.common.js` - Konfigurasi umum
- `webpack.dev.js` - Development configuration
- `webpack.prod.js` - Production configuration

### Testing
- `jest.config.js` - Jest configuration
- `codecept.conf.js` - CodeceptJS configuration

### Code Quality
- `eslint.config.mjs` - ESLint rules
- `babel.config.json` - Babel configuration

## 🤝 Contributing

1. Fork repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📝 Code Style

Proyek ini menggunakan:
- **ESLint** dengan konfigurasi Dicoding Academy
- **Prettier** untuk code formatting
- **Conventional Commits** untuk commit messages

## 🐛 Troubleshooting

### Common Issues

1. **Development server tidak start**
   ```bash
   # Clear node_modules dan reinstall
   rm -rf node_modules package-lock.json
   npm install
   ```

2. **Build gagal**
   ```bash
   # Check dependencies
   npm audit fix
   ```

3. **Tests gagal**
   ```bash
   # Run tests dengan verbose output
   npm test -- --verbose
   ```

## 📄 License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Dicoding Academy](https://dicoding.com) - Learning platform dan guidelines
- [Workbox](https://developers.google.com/web/tools/workbox) - PWA tools
- [Webpack](https://webpack.js.org/) - Module bundler

---

**Made with ❤️ for Dicoding Submission**

> Jika Anda menemukan bug atau memiliki saran, silakan buat issue di repository ini.
