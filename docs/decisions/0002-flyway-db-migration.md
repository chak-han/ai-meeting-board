# 0002. DB 테이블 변경을 Flyway 마이그레이션으로 관리한다

- 상태: 채택
- 날짜: 2026-12-17

## 맥락

그동안 `spring.jpa.hibernate.ddl-auto=update`로 Hibernate가 엔티티를 보고 테이블을 알아서 고치게 했다. 실험해 보니 문제가 있었다.

- 엔티티 필드 이름을 `title` → `name`으로 바꾸면 Hibernate는 이름이 바뀐 걸 모르고 `alter table if exists task add column name varchar(255)`만 실행한다.
- 옛 `title` 컬럼에 데이터가 남고 새 `name`은 비어서, API 응답의 제목이 전부 `null`이 된다. 에러는 나지 않는다.
- 어떤 SQL이 언제 실행됐는지 기록이 남지 않아서, 다른 컴퓨터나 배포 서버의 DB가 지금과 같은지 알 수 없다.

앞으로 보드, 멤버, 초대 같은 테이블이 늘어나고 배포도 할 예정이라, 테이블 변경을 코드처럼 관리할 방법이 필요했다.

## 결정

**Flyway**로 테이블 변경을 SQL 파일로 관리하고, Hibernate는 검사만 하게 한다.

- `build.gradle`: `spring-boot-starter-flyway`, `runtimeOnly 'org.flywaydb:flyway-database-postgresql'`
- SQL 파일: `src/main/resources/db/migration/V<버전>__<설명>.sql`. 한 번 적용한 파일은 고치지 않고 다음 변경은 새 버전 파일로 만든다.
- `spring.jpa.hibernate.ddl-auto=validate`: 엔티티와 테이블이 안 맞으면 서버가 켜지지 않는다.
- `spring.flyway.baseline-on-migrate=true`: 이미 테이블이 있던 로컬 DB는 V1까지 적용된 것으로 표시만 한다.

## 고려한 대안

| 대안                   | 장점                                                                       | 고르지 않은 이유                                                                                                            |
| ---------------------- | -------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `ddl-auto=update` 유지 | 설정이 필요 없다                                                           | 이름 바꾸기·컬럼 삭제를 못 하고, 실행 기록이 없다. 배포 DB에 쓰기 위험하다.                                                 |
| Liquibase              | Spring Boot가 기본 지원한다. 변경 내용을 XML/YAML 등으로도 쓸 수 있다      | 이 프로젝트에는 SQL 파일만으로 충분하다. Flyway는 우리가 쓴 SQL을 그대로 실행해서, 실행되는 SQL을 바로 읽고 설명할 수 있다. |
| Flyway (채택)          | 파일 이름 규칙과 `flyway_schema_history` 기록만 알면 동작을 설명할 수 있다 | 아래 "결과"의 단점                                                                                                          |

## 결과

좋은 점

- 빈 DB에서 서버를 켜면 Flyway가 V1을 실행해 테이블을 만들고, `flyway_schema_history`에 기록한다. 같은 DB로 다시 켜면 아무것도 실행하지 않는다.
- 서버가 켜질 때 Flyway가 Hibernate 검사보다 먼저 실행돼서, 빈 DB에서도 검사를 통과한다.
- 엔티티와 테이블이 어긋나면 `Schema validation: missing column [name] in table [task]`로 서버가 바로 멈춘다. 조용히 `null`이 나가는 것보다 빨리 알 수 있다.

감수한 점

- Flyway는 SQL을 만들어 주지 않는다. 엔티티를 바꾸면 그에 맞는 SQL 파일(예: `ALTER TABLE task RENAME COLUMN title TO name;`)을 직접 써야 한다.
- SQL 파일을 커밋에서 빠뜨리면 다른 환경에서 서버가 켜지지 않는다. 실제로 V1 파일이 빠진 채 머지돼서, 빈 DB에서 `No migrations found` → `Schema validation: missing table [member]`가 났고 바로 다음 PR로 파일을 추가했다.
- 연습용 `Memo` 엔티티의 `memo` 테이블은 마이그레이션 파일이 없다 (`practice` 패키지는 Git에 올리지 않는다). 로컬 DB에는 테이블이 이미 있어서 괜찮지만, 빈 DB에서는 `validate`에서 멈춘다.
