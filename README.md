# GTI MOBILE – بزرگ‌ترین سرقت ایران

بازی جهان‌باز سه‌بعدی فارسی در شهر اصفهان با کنترل لمسی کامل.

## فناوری
- موتور: **Three.js (WebGL)** + React/TypeScript + Tailwind
- بسته‌بندی موبایل: **Capacitor** (پوشه‌های `android/` و `ios/` ساخته شده‌اند)

## اجرا
```bash
npm install
npm run dev        # توسعه
npm run build      # خروجی dist/index.html
```

## خروجی اندروید (APK)
نیازمند Android Studio / Android SDK + JDK 17:
```bash
npm run build
npx cap sync android
cd android && ./gradlew assembleDebug      # APK: android/app/build/outputs/apk/debug/app-debug.apk
# یا: npx cap open android
```

## خروجی iOS
نیازمند macOS + Xcode + CocoaPods:
```bash
npm run build
npx cap sync ios
npx cap open ios     # سپس Archive / Run از Xcode
```

## کنترل‌ها (صفحه‌کلید برای تست روی کامپیوتر)
WASD حرکت · Space پرش/ترمز دستی · Shift دویدن · F سوار/پیاده · E تعویض سلاح · J مشت · K شلیک · Q هدف‌گیری · Esc منو

## چیت‌کدها
`GTIARMS` همه سلاح‌ها · `GTIHEAL` جان و زره کامل · `GTICLEAN` پاک شدن ستاره‌های پلیس
