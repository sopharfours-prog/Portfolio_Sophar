# Portfolio_Sophar

[![Live Web Preview](https://img.shields.io/badge/Live%20Preview-Open%20Website-2ea44f?style=for-the-badge)](https://sopharfours-prog.github.io/Portfolio_Sophar/)

ເວັບໄຊ portfolio ແບບ static, ບໍ່ມີຖານຂໍ້ມູນ ຫຼື backend. ເປີດໂຟນເດີໃນ VS Code ແລະເປີດໃຊ້ຜ່ານ Live Server (ຄລິກຂວາໃສ່ `index.html` → Open with Live Server).

## ເພີ່ມຜົນງານ

ເປີດ `data/projects.js` ແລ້ວຄັດລອກ object ຂອງ project ເດີມໄປວາງຕໍ່ທ້າຍ array. ປ່ຽນ `id` ໃຫ້ບໍ່ຊ້ຳກັນ ແລະກຳນົດ `category` ເປັນ `design`, `video` ຫຼື `web`.

ສຳລັບຜົນງານປະເພດ web, ໃຫ້ເພີ່ມ `tech: ["HTML", "CSS"]` ແລະ `url: "https://..."` ເພື່ອສະແດງປຸ່ມ Visit Website.

## ເພີ່ມຮູບ

ໃສ່ໄຟລ໌ຮູບ (jpg, png, webp, avif, svg) ໄວ້ໃນ `assets/images/projects/` ແລ້ວອ້າງຊື່ໄຟລ໌ໃນຄ່າ `image` ແລະ `images` ຂອງ project ນັ້ນ.

ແນະນຳໃຫ້ໃຊ້ຮູບອັດຕາສ່ວນ 16:10, ຄວາມກວ້າງ 1600px ແລະໄຟລ໌ WebP ຂະໜາດບໍ່ເກີນ 300KB.

## ປ່ຽນອີເມລ / WhatsApp / Facebook

ແກ້ໄຂຄ່າໃນ `js/config.js` (`email`, `whatsapp`, `facebook`, `facebookUrl`).

## ແກ້ຂໍ້ມູນໜ້າຫຼັກ (ຮູບໂປຣໄຟລ໌, ປະສົບການ, ທັກສະ ແລະການສຶກສາ)

ເປີດ `data/profile.js`

- `PROFILE` ກຳນົດ path ຮູບແຍກສຳລັບ Hero (`profile.png`), About (`about.png`) ແລະການສຶກສາ (`education.png`) (ໃສ່ຮູບໄວ້ໃນ `assets/images/profile/`)
- `SERVICES` ຂໍ້ມູນບໍລິການພາສາລາວ ແລະອັງກິດ ທີ່ສະແດງໃນໜ້າຫຼັກ
- `EXPERIENCE` ຂໍ້ມູນປະສົບການເຮັດວຽກ (`logo` ໃຊ້ກຳນົດ path ຂອງໂລໂກ້; ຖ້າປະໄວ້ຫວ່າງ ຈະສະແດງຕົວອັກສອນຫຍໍ້ຈາກ `initials`)
- `EDUCATION` ຂໍ້ມູນປະຫວັດການສຶກສາ
- `TECH_SKILLS` ທັກສະດ້ານເຕັກນິກ ສະແດງເປັນແຖບຄວາມຄືບໜ້າ (`level` ຕັ້ງແຕ່ 0–100)
- `PRO_SKILLS` ທັກສະວິຊາຊີບ ສະແດງເປັນວົງມົນ (`level` ຕັ້ງແຕ່ 0–100)

## ແກ້ຂໍ້ຄວາມ “ກ່ຽວກັບຂ້ອຍ” ແລະສ່ວນຕິດຕໍ່

ແກ້ໄຂຄ່າໃນ `js/language.js` (`aboutP`, `collabP`, `whyP`).

## ລິ້ງໂຊຊຽວ ແລະທີ່ຢູ່

ແກ້ໄຂຄ່າໃນ `js/config.js` (`facebookUrl`, `instagramUrl`, `lineUrl`, `linkedinUrl`, `githubUrl`, `address`).

## ປ່ຽນພາສາ ແລະຂໍ້ຄວາມ

ແກ້ໄຂຂໍ້ຄວາມໃນ `js/language.js` ພາຍໃນ object `translations` (`lao` ແລະ `en`). ປ່ຽນພາສາເລີ່ມຕົ້ນໄດ້ທີ່ `defaultLanguage` ໃນ `js/config.js`.

ແຖບດ້ານເທິງມີຕົວເລືອກພາສາ Lao (LA) ແລະ English (EN), ພ້ອມປຸ່ມ Dark Mode ທີ່ຈື່ຈຳຄ່າທີ່ຕັ້ງໄວ້. ໂລໂກ້ໃຊ້ຮູບ `assets/logo/sophar-signature.png`.

## ຟອນ

ທັງພາສາລາວ ແລະພາສາອັງກິດໃຊ້ Futura 100 LAO ຈາກໄຟລ໌ WOFF2 ໃນ `assets/fonts/futura-100-lao/`. ການກຳນົດນ້ຳໜັກຟອນ ແລະ `@font-face` ຢູ່ໃນ `css/style.css`.

## ສີຂອງທີມ

ໂໝດສະຫວ່າງໃຊ້ສີພື້ນຫຼັງ `#FFF9F2`, ຫົວຂໍ້ ແລະລິ້ງເນັ້ນໃຊ້ສີນ້ຳເງິນເຂັ້ມ `#1B365D`, ແລະຂໍ້ຄວາມໃຊ້ສີເກືອບດຳ `#111827`. ໂໝດມືດໃຊ້ສີພື້ນຫຼັງ `#0e1726` ແລະສີຕົວອັກສອນຂາວນວນ `#F3F6FB`. ຮູບໂປຣໄຟລ໌ປັບຄ່າ brightness ແລະ contrast ເບົາໆ ເພື່ອໃຫ້ເຂົ້າກັບໂທນສີ. ກຳນົດສີ ແລະຄ່າຮູບໄວ້ໃນ `css/style.css`.

## ເພີ່ມເວັບໄຊໃສ່ໜ້າຈໍຫຼັກ

ເວັບໄຊຮອງຮັບການຕິດຕັ້ງຜ່ານ Web App Manifest ແລະ Service Worker. ຕ້ອງເປີດຜ່ານ HTTPS ຫຼື `localhost` (ບໍ່ຮອງຮັບການຕິດຕັ້ງເມື່ອເປີດໄຟລ໌ `index.html` ໂດຍກົງ). ໃນມືຖື ໃຫ້ໃຊ້ເມນູຂອງ browser ເຊັ່ນ **Add to Home Screen** ຫຼື **Install app**. ຊື່ ແລະໄອຄອນຂອງແອັບກຳນົດໄວ້ໃນ `manifest.webmanifest`.

Service Worker ດຶງໄຟລ໌ຫຼ້າສຸດຈາກເຄືອຂ່າຍ ແລະອັບເດດສຳເນົາໃນ cache; ຖ້າອອບລາຍ ຈະໃຊ້ສຳເນົາທີ່ເກັບໄວ້. ເມື່ອເພີ່ມ ຫຼືປ່ຽນລາຍການໄຟລ໌ທີ່ຕ້ອງ cache ລ່ວງໜ້າ, ໃຫ້ປ່ຽນເວີຊັນ `CACHE_NAME` ໃນ `service-worker.js`.

## ໂຄງສ້າງ

- ໜ້າຫຼັກມີສ່ວນຕ່າງໆຕາມລຳດັບ Home > About > Portfolio > Services > Skills > Education > Experience > Contact; ເມື່ອເລື່ອນໜ້າ ປຸ່ມເມນູຈະເນັ້ນຕາມສ່ວນທີ່ກຳລັງເບິ່ງ.
- `index.html` (ໜ້າຫຼັກ ແລະສ່ວນທີ່ເລື່ອນພາຍໃນໜ້າ), `about.html` (ໜ້າ About ແລະ Experience ແບບແຍກ), `work.html`, `project.html`
- `css/style.css`, `css/animations.css`, `css/responsive.css`
- `js/main.js`, `js/language.js`, `js/portfolio.js`, `js/config.js`, `js/safe-html.js`
- `data/projects.js`
- `manifest.webmanifest`, `service-worker.js`
- `assets/`

## ຄວາມປອດໄພເມື່ອນຳໃຊ້ຈິງ

ຄ່າ project ແລະ profile ຈະຖືກ escape ກ່ອນນຳໄປສະແດງ. ຮູບພາຍໃນຈະຈຳກັດໃຫ້ໂຫຼດຈາກ origin ດຽວກັນເທົ່ານັ້ນ, ແລະລິ້ງອອກໄປຫາ project ຫຼືໂຊຊຽວຈະຕ້ອງໃຊ້ HTTPS.

ທຸກໜ້າກຳນົດ CSP ແລະ referrer policy ແບບເຂັ້ມງວດຜ່ານ metadata. GitHub Pages ບໍ່ຮອງຮັບການກຳນົດ response headers ເອງ, ແລະ metadata ບໍ່ສາມາດບັງຄັບໃຊ້ `frame-ancestors`, `X-Content-Type-Options`, `Permissions-Policy` ຫຼື HSTS ໄດ້. ໃຫ້ເປີດ **Enforce HTTPS** ໃນການຕັ້ງຄ່າ GitHub Pages. ຖ້າຕ້ອງການຄວບຄຸມ response headers ຢ່າງຄົບຖ້ວນ, ໃຫ້ໃຊ້ CDN/reverse proxy ຫຼື hosting ທີ່ຮອງຮັບການກຳນົດ headers.

ຖ້າຍ້າຍໄປໃຊ້ hosting ທີ່ຮອງຮັບ response headers, ໃຫ້ໃຊ້ຄ່າພື້ນຖານຕໍ່ໄປນີ້ ແລະປັບໃຫ້ເໝາະກັບວິທີ deploy:

```text
Content-Security-Policy: default-src 'self'; base-uri 'self'; object-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self'; font-src 'self'; connect-src 'self'; form-action 'self'; frame-ancestors 'none'
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
X-Frame-Options: DENY
```

ຈຳເປັນຕ້ອງໃຊ້ `style-src 'unsafe-inline'` ເພາະຕອນນີ້ໜ້າເວັບສ້າງ style ສຳລັບແຖບຄວາມຄືບໜ້າຂອງທັກສະແບບ inline. ໃຫ້ເພີ່ມ `Strict-Transport-Security` ຫຼັງຈາກເປີດໃຊ້ HTTPS ຢ່າງຖາວອນແລ້ວເທົ່ານັ້ນ; ລວມ subdomains ເຂົ້າໄປກໍຕໍ່ເມື່ອ subdomain ທຸກອັນໃຊ້ HTTPS ເຊັ່ນກັນ.
