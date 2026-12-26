# 2027 주바라봄 성경읽기 (웹 배포용)

GitHub 저장소 **맨 위(루트)**에 이 폴더 안의 파일을 그대로 올리면 Netlify가 자동 배포합니다.

- `index.html` : 앱 본체 (성경 본문 포함)
- `manifest.json`, `sw.js`, `icons/`, `favicon.ico` : 홈 화면 추가(앱처럼 사용), 아이콘, 오프라인 지원
- `netlify.toml` : Netlify 설정 (Publish directory = 루트, Build command 없음)

Netlify에서 Build command는 비우고 Publish directory는 `.`(또는 비움)로 두세요.
