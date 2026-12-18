# `@Transactional`인데 체크 예외에서 저장이 남는 문제

- 날짜: 2026-12-18
- 환경: Spring Boot 4.2.0 (Spring Framework 7.1.0), Spring Data JPA, PostgreSQL 17

## 문제

`@Transactional` 메서드에서 저장을 두 번 한 뒤 예외가 나면 둘 다 취소될 거라고 생각했다. 그런데 예외 종류를 `Exception`으로 바꾸자, **응답은 500인데 두 저장이 DB에 그대로 남았다.**

사용자 화면에는 실패로 보이는데 데이터는 남는다. 쇼핑몰이라면 "주문 실패"가 떴는데 주문 행이 생긴 상태다. 사용자가 다시 주문하면 주문이 두 건이 된다.

## 재현

연습용 `Memo` 도메인에서 메모 2개를 저장한 뒤 일부러 예외를 던지는 메서드 네 개를 만들었다. 저장 코드는 모두 같고, `@Transactional` 유무와 예외 종류만 다르다.

```java
@Transactional
public void createTwoThenFail(String content) {
    memoRepository.save(new Memo(content + " 1"));
    memoRepository.save(new Memo(content + " 2"));
    throw new IllegalStateException("두 번째 저장 뒤 실패: " + content);
}

// @Transactional 없음
public void createTwoThenFailNoTx(String content) { /* 같은 내용 */ }

@Transactional
public void createTwoThenFailChecked(String content) throws Exception {
    memoRepository.save(new Memo(content + " 1"));
    memoRepository.save(new Memo(content + " 2"));
    throw new Exception("두 번째 저장 뒤 실패: " + content);
}

@Transactional(rollbackFor = Exception.class)
public void createTwoThenFailCheckedFixed(String content) throws Exception { /* 같은 내용 */ }
```

각각 `POST /api/practice/rollback/{runtime|no-tx|checked|checked-fixed}`로 호출했다. 트랜잭션 로그는 `logging.level.org.springframework.orm.jpa.JpaTransactionManager=DEBUG`로 켰다.

## 결과

| 메서드                          | 예외                    | 응답 | 트랜잭션 로그                                                                   | 남은 메모 |
| ------------------------------- | ----------------------- | ---- | ------------------------------------------------------------------------------- | --------- |
| `createTwoThenFail`             | `IllegalStateException` | 500  | `Initiating transaction rollback`                                               | 0개       |
| `createTwoThenFailNoTx`         | `IllegalStateException` | 500  | `save()`마다 `Creating new transaction ... SimpleJpaRepository.save` → `commit` | **2개**   |
| `createTwoThenFailChecked`      | `Exception`             | 500  | `Initiating transaction commit`                                                 | **2개**   |
| `createTwoThenFailCheckedFixed` | `Exception`             | 500  | `Initiating transaction rollback`                                               | 0개       |

`checked` 요청의 로그:

```
Creating new transaction with name [com.aimeetingboard.api.practice.MemoService.createTwoThenFailChecked]
Hibernate: insert into memo (content) values (?)
Hibernate: insert into memo (content) values (?)
Initiating transaction commit
java.lang.Exception: 두 번째 저장 뒤 실패: 체크
```

- 네 경우 모두 `Hibernate: insert`가 2번 나갔다. `IDENTITY` 방식이라 `save()` 때 바로 INSERT가 나간다. 롤백은 이미 나간 INSERT도 커밋 전이면 취소한다.
- 롤백된 요청도 DB의 id 번호는 쓴다. `runtime` 요청 뒤에 저장된 메모의 id는 17, 18을 건너뛰고 19, 20이었다.

## 원인

Spring의 `@Transactional`은 기본으로 **`RuntimeException`과 `Error`에서만 롤백하고, 체크 예외에서는 커밋**한다. 옛 EJB 규칙("체크 예외는 예상한 업무 상황이니 그때까지 한 작업은 살린다")을 따른 것이다.

> Any `RuntimeException` or `Error` triggers rollback, and any checked `Exception` does not.
> — Spring Framework Reference, `@Transactional` Settings

커밋·롤백은 DB에 남길지만 정한다. 예외는 커밋한 뒤에도 그대로 Controller 밖으로 나가서 응답은 500이 된다. 그래서 **응답만 보고는 DB가 어떻게 됐는지 알 수 없다.**

`@Transactional`이 없으면 `save()`가 각자 트랜잭션을 열고 바로 커밋한다. 예외가 날 때는 이미 둘 다 확정된 뒤라 되돌릴 게 없다.

## 해결

롤백할 예외를 `rollbackFor`로 추가한다.

```java
@Transactional(rollbackFor = Exception.class)
```

`Exception`과 그 자식 예외에서도 롤백한다. 로그가 `Initiating transaction commit`에서 `Initiating transaction rollback`으로 바뀌고 메모가 남지 않았다.

프로젝트 전체 기본값을 바꾸는 방법도 있다. Spring 6.2부터 `@EnableTransactionManagement(rollbackOn = RollbackOn.ALL_EXCEPTIONS)`로 모든 예외에서 롤백하게 할 수 있고, 공식 문서도 EJB식 커밋 동작이 필요한 게 아니라면 이렇게 바꾸기를 권한다. 이 프로젝트의 Service는 지금 `RuntimeException`(`ResponseStatusException`)만 던져서 아직 적용하지 않았다.

## 정리

- 여러 저장을 "전부 성공 아니면 전부 취소"로 묶으려면 Service 메서드에 `@Transactional`을 붙인다.
- `@Transactional`이 있어도 체크 예외는 기본으로 커밋된다. 체크 예외를 던지는 메서드는 `rollbackFor`를 같이 쓴다.
- 응답 코드(500)와 DB 결과(커밋/롤백)는 따로 정해진다.

## 참고

- [Rolling Back a Declarative Transaction](https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/rolling-back.html)
- [Using `@Transactional` — `@Transactional` Settings](https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/annotations.html)
