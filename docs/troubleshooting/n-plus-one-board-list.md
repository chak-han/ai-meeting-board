# 보드 목록에서 보드 수만큼 SQL이 나가는 문제 (N+1)

- 날짜: 2026-12-29
- 환경: Spring Boot 4.2.0, Spring Data JPA, PostgreSQL 17

## 문제

홈의 내 보드 목록(`GET /api/boards`)은 결과가 맞게 나왔다. 그런데 SQL 로그를 보니 **보드가 하나 늘 때마다 `board` 조회가 하나씩 더 나갔다.** 보드가 100개면 목록 한 번에 101번 조회한다.

## 재현

`spring.jpa.show-sql=true`로 SQL을 출력하고, 보드가 3개인 회원으로 `GET /api/boards`를 호출했다.

```java
for (BoardMember boardMember : boardMemberRepository.findAllByMemberOrderByBoardIdAsc(member)) {
    responses.add(boardMember.getBoard().toResponse());
}
```

```
Hibernate: select ... from member m1_0 where m1_0.github_id=?
Hibernate: select ... from board_member bm1_0 where bm1_0.member_id=? order by bm1_0.board_id
Hibernate: select b1_0.id,b1_0.name from board b1_0 where b1_0.id=?
Hibernate: select b1_0.id,b1_0.name from board b1_0 where b1_0.id=?
Hibernate: select b1_0.id,b1_0.name from board b1_0 where b1_0.id=?
```

## 원인

`BoardMember`의 `board`는 `@ManyToOne(fetch = FetchType.LAZY)`다. `board_member`를 조회할 때는 보드 번호만 가져오고, 보드 이름은 **읽는 순간** 따로 조회한다. 반복문 안에서 이름을 읽으니 보드 수만큼 조회가 나갔다.

`getBoard()`만 호출했을 때는 SQL이 나가지 않았고, `toResponse()`가 `name`을 읽을 때 나갔다.

## 해결

목록을 조회할 때 `board`도 같이 가져오도록 fetch join을 썼다.

```java
@Query("select bm from BoardMember bm join fetch bm.board where bm.member = :member order by bm.board.id")
List<BoardMember> findAllWithBoard(Member member);
```

```
Hibernate: select ... from member m1_0 where m1_0.github_id=?
Hibernate: select bm1_0.id,b1_0.id,b1_0.name,bm1_0.member_id,bm1_0.role from board_member bm1_0 join board b1_0 on b1_0.id=bm1_0.board_id where bm1_0.member_id=? order by b1_0.id
```

## 결과

`board`만 따로 조회하는 SQL의 수:

| 조회 방법                   | 보드 2개 | 보드 3개 |
| --------------------------- | -------- | -------- |
| 고치기 전                   | 2번      | 3번      |
| `join fetch`                | **0번**  | **0번**  |
| `join`만 사용 (`fetch` 없음) | 2번      | 재지 않음 |

`join`만 쓰면 두 테이블을 연결할 뿐 보드의 내용은 가져오지 않아서 문제가 그대로 남는다.

## 정리

- 화면이 맞게 나와도 SQL 수는 따로 확인해야 한다.
- `LAZY`로 연결된 값을 반복문에서 읽으면 N+1이 생길 수 있다.
- 목록에서 연결된 값이 꼭 필요하면 `join fetch`로 한 번에 가져온다.
