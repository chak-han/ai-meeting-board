# AI 회의 보드

실시간 공동 편집 회의 노트에서 AI가 할 일을 추출해 칸반 보드 카드로 만드는 협업 도구.
취업용 포트폴리오 프로젝트다. 기능 개수보다 **학습자가 모든 코드를 설명할 수 있는 것**이 우선이다.

## 구조 (모노레포)

- `apps/web`: 프론트엔드. Next.js (App Router), TypeScript, Tailwind CSS
- `apps/api`: 백엔드. Java 21, Spring Boot, Spring Data JPA, PostgreSQL, Gradle
- `docs/devlog`: 날짜별 개발 일지 (`YYYY-MM-DD.md`)
- `docs/decisions`: 기술 결정 기록 (ADR)
- `docs/troubleshooting`: 문제 해결 기록

## 학습 영역과 위임 영역

- **학습 영역**: 3단계로 익힌다. 같은 패턴의 1회차는 에이전트가 코드와 줄별 설명을 주고
  학습자가 보면서 직접 친다. 2회차는 미션과 3단계 힌트로 학습자가 짠다.
  3회차는 학습자가 혼자 짜고 에이전트는 리뷰만 한다.
  모든 회차가 끝나면 학습자가 코드를 설명하는 질문 2~3개에 답한다.
  - Spring: Controller, Service, Repository, Entity, DTO, 권한 검사, 트랜잭션
  - Next.js: 컴포넌트, 상태 관리, 데이터 요청 흐름
- **위임 영역**: 에이전트가 작성할 수 있다. 단, 학습자가 설명할 수 있어야 머지한다.
  - 빌드·설정 파일, Docker, CI, 배포 설정, 테스트 뼈대, 반복적인 UI 마크업

## 명령

(프로젝트를 만들면서 추가한다)

## Git 규칙

- 초기 세팅 커밋을 제외하고 `main`에 직접 커밋하지 않는다. 기능마다 `feat/기능이름` 브랜치를 만든다.
- 커밋 메시지는 `feat:` `fix:` `docs:` `refactor:` `test:` `chore:` 중 하나로 시작하고 한국어로 쓴다.
- `.env`, API 키, 비밀번호는 절대 커밋하지 않는다.

## 정확성

- Next.js와 Spring Boot는 버전마다 문법이 다르다. 코드를 제안하기 전에 공식 문서(가능하면 Context7 MCP)로 현재 버전 문법을 확인한다.
- 한 에이전트가 작성하거나 제안한 코드는 다른 에이전트가 리뷰한다.
