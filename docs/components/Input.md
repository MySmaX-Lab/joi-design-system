# Input 계약

> 한 줄 입력 칸이에요. 글자·검색·날짜/시간 칸에 써요.

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (v0.5, 2026-12-18) |
| Figma | `Input` (node `707:730`) |
| 코드 | `src/components/Input/` |
| 먼저 필요한 것 | `tokens.css` |
| 쓰이는 곳 | 거의 모든 폼, 검색, 날짜·시간 칸 |

## 1. 어디에서 가져오나

```tsx
import { Input } from './ui';
import type { InputProps } from './ui';
```

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 만들 수 있는 값 |
|---|---|---|---|
| size | 'sm' \| 'md' \| 'lg' \| 'xl' | 'lg' | 32 · 36 · 40 · 48 |
| leadingIcon · trailingIcon | ReactNode | — | 16px 아이콘 |
| invalid | boolean | false | 빨간 테두리 + aria-invalid |
| fieldClassName | string | — | 바깥 칸에 붙일 클래스 |
| 나머지 | input 기본 | — | value · placeholder · type … |

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| Size | `size` | ✅ | HTML `size` 속성 대신 이 이름이에요. |
| Text · Value | `placeholder` · 입력값 | ✅ | — |
| Leading/Trailing icon (+ swap) | `leadingIcon` · `trailingIcon` | ✅ | — |
| State: Error | `invalid` | ❌ | 오류는 상태라서 이름을 바꿨어요. |
| State: Disabled | `disabled` | ✅ | — |

## 4. 쓰는 원칙

1. 칸 위에 보이는 `<label>`을 붙이고 `htmlFor`로 연결해요.
2. 오류 문구는 `aria-describedby`로 칸에 이어요.
3. 폼 안 크기는 lg가 기본, 표 안은 sm.

## 5. 제대로 썼는지 확인하는 법

- **타입 검사** `npx tsc --noEmit`: 필수 prop이 빠지거나 정해지지 않은 값을 넣으면 오류가 나요.
- **검색**
  ```bash
  # raw <input> 쓰는 곳
  grep -rn "<input" src/screens --include=*.tsx
  ```
- **리뷰 체크리스트**: [ ] label이 있는가 [ ] invalid일 때 오류 문구가 이어졌는가

## 6. 정상 사용 예시

```tsx
<label htmlFor="title">제목</label>
<Input id="title" placeholder="입력해 주세요" invalid={!!err} aria-describedby="title-err" />
<Input size="sm" leadingIcon={<IconSearch />} placeholder="검색" aria-label="검색" />
```

## 7. 시스템을 우회하는 반례

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|
| placeholder만 있고 label 없음 | 입력하면 안내가 사라지고 낭독기 이름도 약해요. | 보이는 `<label>` |

## 8. 접근성 요구사항

| 항목 | 요구사항 | 지금 상태 |
|---|---|---|
| 이름 | `<label>` 또는 aria-label | ✅ (쓰는 곳에서) |
| 입력 중 표시 | 파란 테두리 | ✅ 5.75 |
| 기본 테두리 | WCAG 1.4.11 (테두리·점 같은 비문자 대비 3:1) | ⚠️ border/neutral/primary 1.31:1 — 질문 목록 참고 |
| 안내 글자 | 4.5:1 | ✅ placeholder 4.64 |

## 9. 알려진 문제와 할 일

1. 드롭다운처럼 누르는 칸(오른쪽 화살표)은 아직 별도 컴포넌트가 없어요. 지금은 `trailingIcon`으로 모양만 맞춰요.

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-18 | 첫 작성 (v0.5) |
