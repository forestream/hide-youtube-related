# Related Hider for YouTube

YouTube의 관련 영상 숨기기, 썸네일 흑백·가리기, 무한스크롤 막기를 켜고 끄는 브라우저 확장 프로그램 (Chrome / Firefox, Manifest V3).

## 기능

- 시청 페이지의 관련 영상 목록 숨기기
- 썸네일 표시: 원본 / 흑백 / 회색 상자 / 숨김
- 무한스크롤 막기: 댓글, 관련 영상, 홈·검색·채널 피드 끝에 '더 보기' 버튼 표시

데스크톱(www.youtube.com)과 모바일 페이지(m.youtube.com, 안드로이드용 Firefox 기본 페이지) 모두 지원합니다.

화면 언어는 브라우저 언어를 따릅니다. 한국어와 영어를 지원하며 그 밖의 언어는 영어로 표시됩니다. 문구는 `_locales/`에 있습니다.

## 개발용 설치

- Chrome: `chrome://extensions` → 개발자 모드 → '압축해제된 확장 프로그램을 로드' → 이 폴더 선택
- Firefox: `about:debugging#/runtime/this-firefox` → '임시 부가 기능 로드' → `manifest.json` 선택
  (Firefox용 설정은 `manifest.firefox.json`에 있고, 빌드할 때 합쳐집니다)

## 패키지 빌드

```powershell
powershell -ExecutionPolicy Bypass -File build.ps1
```

`dist/` 폴더에 `-chrome.zip`, `-firefox.zip`이 생성됩니다. Node.js가 필요합니다.
버전을 올릴 때는 `manifest.json`의 `version`만 바꾸면 됩니다.

스토어 등록 문구는 [docs/store-listing.md](docs/store-listing.md)에 있습니다.

## 라이선스

[MIT](LICENSE)
