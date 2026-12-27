# Swiftly

تطبيق Swift عربي لتعلّم اللغة وSwiftUI من الصفر إلى الاستخدام المتقدم.

## Native Swift app

مشروع iOS الأصلي موجود في `Swiftly.xcodeproj`. الواجهة مبنية بـ SwiftUI، وحالة التقدم محفوظة على الجهاز باستخدام `UserDefaults`.

## Build

ابنِ التطبيق من macOS باستخدام:

```bash
xcodebuild \
  -project Swiftly.xcodeproj \
  -scheme Swiftly \
  -configuration Release \
  -sdk iphoneos \
  -destination 'generic/platform=iOS' \
  -archivePath build/Swiftly.xcarchive \
  archive \
  CODE_SIGNING_ALLOWED=NO \
  CODE_SIGNING_REQUIRED=NO \
  CODE_SIGN_IDENTITY="" \
  DEVELOPMENT_TEAM=""
```

## GitHub Actions

شغّل مسار `Build unsigned IPA` يدويًا من تبويب Actions أو عند الدفع إلى `main`. يرفع المسار ملفًا باسم `Swiftly-unsigned.ipa` كـ artifact.