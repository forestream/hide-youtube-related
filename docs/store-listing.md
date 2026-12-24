# 스토어 등록 자료

## 공통 문구

**이름**: 유튜브 관련 영상 숨기기 (한국어) / Related Hider for YouTube (영어)

**요약 (Chrome 132자 / AMO 250자 이내)**

> YouTube 관련 영상 숨기기, 썸네일 흑백·가리기, 댓글·관련 영상·피드 무한스크롤 막기를 켜고 끕니다.

**상세 설명**

```
YouTube를 볼 때 다음 영상으로 끌려가는 요소를 줄여 주는 확장 프로그램입니다.
툴바 아이콘을 눌러 각 기능을 따로 켜고 끌 수 있습니다.

■ 관련 영상 숨기기
  시청 페이지 오른쪽(또는 아래)의 관련 영상 목록을 숨깁니다.

■ 썸네일 표시 방식
  · 원본: 그대로 표시
  · 흑백: 썸네일을 흑백으로 표시
  · 회색: 썸네일 자리를 회색 상자로 가림
  · 숨김: 썸네일을 숨기고 제목만 표시

■ 무한스크롤 막기
  목록 끝에서 자동으로 더 불러오지 않고 '더 보기' 버튼을 표시합니다.
  댓글, 관련 영상, 홈·검색·채널 피드에 각각 적용할 수 있습니다.

데스크톱 YouTube와 모바일 YouTube(m.youtube.com, 안드로이드용 Firefox)에서 모두 동작합니다.

개인정보를 수집하거나 외부로 전송하지 않습니다.
설정은 브라우저 동기화 저장소(storage.sync)에만 저장됩니다.

YouTube는 Google LLC의 상표이며, 이 확장 프로그램은 Google 또는 YouTube와 관련이 없습니다.
```

## Chrome 웹스토어 대시보드

| 항목 | 입력값 |
|---|---|
| 패키지 | `dist/hide-youtube-related-<버전>-chrome.zip` |
| 카테고리 | 생산성 계열(도구) 중 선택 |
| 언어 | 한국어 |
| 단일 목적 | YouTube 페이지의 관련 영상, 썸네일, 무한스크롤 표시 방식을 사용자가 조정하도록 함 |
| `storage` 권한 사유 | 사용자가 팝업에서 고른 설정(켜기/끄기, 썸네일 방식)을 저장하고 YouTube 탭에 적용하기 위해 사용 |
| 호스트 권한 사유 (`https://www.youtube.com/*`, `https://m.youtube.com/*` 콘텐츠 스크립트) | 해당 페이지에 CSS 클래스를 적용해 관련 영상·썸네일을 숨기고 '더 보기' 버튼을 넣기 위해 필요. 페이지 내용을 읽어 전송하지 않음 |
| 원격 코드 사용 | 아니요 |
| 데이터 사용 | 수집 항목 없음 → 세 가지 준수 항목 모두 체크 |
| 개인정보처리방침 URL | 데이터를 수집하지 않으므로 필수 아님 |

## Firefox 부가 기능(AMO)

| 항목 | 입력값 |
|---|---|
| 패키지 | `dist/hide-youtube-related-<버전>-firefox.zip` |
| 배포 방식 | AMO에 공개 |
| 지원 플랫폼 | Firefox, Firefox for Android |
| 카테고리 | Firefox: 기타 / 외관 중 선택, Android: 기타 |
| 라이선스 | MIT License |
| 소스 코드 제출 | 필요 없음 (빌드·압축 과정이 없는 원본 코드) |
| 개인정보처리방침 | 필요 없음 (`data_collection_permissions: none` 선언됨) |
| 검토자 메모 | "No build step; files are submitted as-is. Settings are stored with storage.sync only." |
