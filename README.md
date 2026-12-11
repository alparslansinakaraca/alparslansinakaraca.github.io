# Alparslan Sina Karaca – Portfolio

GitHub Pages ile yayınlanan statik portfolyo sitesi.

```
├── index.html, pages/, assets/   → Yayınlanan, hazır (build edilmiş) site
├── .nojekyll
└── source/                       → Düzenlenen kaynak dosyalar
    ├── index.html, pages/        → Sayfalar
    ├── components/               → HTML bileşenleri (layout, sections, about-page, service, ui)
    ├── assets/
    │   ├── css/                  → Stiller (base, components, pages)
    │   ├── js/                   → config, core, modules, main.js
    │   └── images/
    ├── build.js                  → Siteyi repo köküne üretir
    ├── server.js                 → Yerel önizleme sunucusu
    └── package.json
```

## Düzenleme
```
cd source
node server.js      # yerel önizleme: http://localhost:3000
node build.js       # değişiklikleri repo köküne işler
```
Ardından `git add . && git commit -m "güncelle" && git push`.
