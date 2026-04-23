# Bookle Mobile

React Native (Expo managed) + TypeScript 로 개발되는 Bookle 프로젝트의 iOS/Android 앱 저장소.

**백엔드 저장소**: `../bookle` (Spring Boot 3.x + Java 21)
**공용 설계 문서**: `./docs` (심볼릭 링크 → `../bookle/docs`)

공용 설계는 모두 backend 저장소의 `docs/` 가 단일 소스입니다. 이 저장소에서는 절대 `docs/` 를 수정하지 않습니다 — 수정은 `bookle/docs/` 에서 하고, 여기서는 symlink 로 최신 내용을 읽기만 합니다.

## 핵심 참조 문서

- @docs/00-overview.md — 전체 아키텍처, 스택, 로드맵
- @docs/02-mobile.md — 이 앱의 설계 상세 (화면 구조, 라이브러리, 빌드 프로파일)
- @docs/04-api.md — 호출 대상 REST API 명세 v1

## 저장소 구성 원칙

- `src/` 아래 구조는 `docs/02-mobile.md` 의 "프로젝트 구조" 절을 따른다.
- 신규 화면/컴포넌트 추가 시 기존 디렉터리 규칙 유지: `screens/`, `components/{reader,wordbook,quiz}/`, `hooks/`, `api/`, `store/`.
- API 호출은 `src/api/` 의 함수만 직접 사용하지 않고, 항상 `src/hooks/*` 의 TanStack Query 훅으로 래핑한다.
- 환경변수는 `app.config.ts` 의 `extra` 로 주입 → `Constants.expoConfig.extra` 로 소비.
- 비밀 키는 `.env` 로만 관리(.gitignore 됨), 커밋 금지.

## 코딩 규칙

- TypeScript strict 모드 전제로 작성. `any` 지양, 필요한 경우 `unknown` 사용.
- 컴포넌트 파일은 named export 기본 (`export function Xxx`). `src/App.tsx` 만 default export (Expo `registerRootComponent` 요구).
- 스타일은 파일별 `StyleSheet.create()` 로 지역화, 공용 색/간격/타이포는 `src/theme/tokens.ts` 참조.
- 최소 주석 원칙. "왜" 가 비자명할 때만 한 줄 주석.

## 백엔드 연동 전제

- Base URL: `https://api.youngmi.works/wordbook` (`app.config.ts` `extra.apiBaseUrl`)
- 모든 요청에 `X-API-Key` 헤더 필수 (axios 인터셉터에서 자동 주입 — `src/api/client.ts`)
- 응답/요청 스키마는 `docs/04-api.md` 와 일치해야 하며, 변경 시 backend·mobile 동시 반영.

## 개발 이터레이션

1. Expo Go 로 초기 확인: `npx expo start` → 간단한 UI 수준만 검증 가능.
2. 실기 테스트: `eas build --profile development --platform ios` 로 Dev Client 설치 후 `npx expo start --dev-client` → 핫 리로드.
3. 베타 배포: `eas build --profile preview` → TestFlight / Play Internal Testing 자동 업로드.
4. 스토어 제출: `eas build --profile production` → `eas submit`.

Apple Developer / Google Play Developer 계정 가입 여부는 backend 저장소의 `docs/03-ops.md` 참조.

## Claude Code 작업 패턴

이 저장소와 `../bookle` 백엔드 저장소는 **독립된 Git 저장소**입니다. 크로스 레포 작업이 필요할 때는:

- 단순 확인·읽기: `claude` 실행 후 `/add-dir ../bookle` 로 백엔드 접근 열기.
- 쓰기까지: 원래는 저장소별 세션 분리가 원칙. 불가피하게 한 세션에서 동시 수정할 땐 `/add-dir` 후 작업하되 커밋은 저장소별로 따로 찍기.
- 공용 `docs/` 수정은 반드시 `bookle/` 쪽에서. mobile 쪽 symlink 는 읽기 전용으로 취급.

상세 작업 패턴은 `~/.claude/plans/ethereal-launching-tarjan.md` 참고.

## 자주 참조할 도메인 개념

- `WordStatus` 전이 규칙: `NEW → LEARNING → DONE` (역방향 자동 전이 없음). 상세는 `docs/word/word_v1.md` 참조.
- 책 원문: 백엔드 `resources/books/{id}.txt` 에서 로드되어 `GET /books/{id}/content` 로 문장 배열 제공. 클라이언트는 문장 → 단어(`tokenize` 유틸) 단위로 분할.
- 4지선다 퀴즈 오답은 v1 에서 **클라이언트 랜덤**으로 추출 (v2 에서 전용 API 고려).
