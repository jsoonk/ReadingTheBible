# 2027 주바라봄 성경읽기 (React Native / Expo SDK 58)

웹앱(`web/bible-365.html`)을 WebView로 감싼 앱입니다. 본문(개역한글판)이 파일 안에 들어 있어 오프라인에서도 읽을 수 있습니다. (글꼴만 인터넷이 있을 때 적용)

## 실행
```bash
npm install
npx expo install --fix     # (선택) SDK 58 권장 버전과 다르면 자동 정렬
npx expo-doctor            # (선택) 설정 점검
npx expo start             # 휴대폰의 Expo Go 앱으로 QR 스캔
```

## 배포 (스토어용 빌드)
```bash
npm install -g eas-cli
eas login
eas build:configure
eas build --platform android   # 또는 ios
```
`app.json`의 `bundleIdentifier`, `package`(com.example.bible365)를 본인 ID로 바꾸세요.

## 안드로이드 APK 만들기 (테스트용, 스마트폰에 바로 설치)
```bash
npm install
npm install -g eas-cli
eas login                              # 무료 Expo 계정 필요 (expo.dev)
eas build --platform android --profile preview
```
- 빌드는 Expo 클라우드에서 진행되며 보통 10~20분 걸립니다.
- 끝나면 터미널에 **APK 다운로드 링크(QR 포함)**가 나옵니다. 스마트폰에서 열어 내려받아 설치하세요.
- 설치 시 "출처를 알 수 없는 앱" 허용이 필요할 수 있습니다.
- 빌드 중 안드로이드 패키지 이름(`com.example.bible365`)을 물으면 그대로 두어도 테스트는 가능합니다. 구글 플레이에 올릴 때는 본인 ID로 바꾸세요.

## 설치 없이 빠르게 테스트하기
```bash
npx expo start
```
스마트폰에 **Expo Go** 앱(SDK 58 지원 버전)을 설치하고 터미널의 QR 코드를 스캔하세요. PC와 스마트폰이 같은 Wi-Fi여야 합니다.

## 웹앱을 수정했을 때
`web/bible-365.html`을 고친 뒤 `npm run sync`를 실행하면 앱에 반영됩니다.

## 알아둘 점
- 체크 기록은 기기 안(WebView 저장소)에 저장됩니다. 계정별 공유 저장은 Claude 안에서만 동작하므로 앱에서는 꺼집니다.
- 읽어주기는 기기의 한국어 음성(expo-speech)을 사용합니다.
