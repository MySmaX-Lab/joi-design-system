# Avatar 계약

> 사람을 이름 첫 글자로 보여 주는 동그라미예요.

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (v0.5, 2026-12-18) |
| Figma | `Avatar` (node `720:7908`) |
| 코드 | `src/components/Avatar/` |
| 먼저 필요한 것 | `tokens.css` |
| 쓰이는 곳 | 사이드바 프로필, 멤버 목록, 일정 참석자, 메뉴 선택지 |

## 1. 어디에서 가져오나

```tsx
import { Avatar } from './ui';
import type { AvatarProps } from './ui';
```

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 만들 수 있는 값 |
|---|---|---|---|
| name | string | **필수** | 사람 이름 (낭독기가 읽고 첫 글자를 보여 줘요) |
| initial | string | 이름 첫 글자 | 다른 글자를 쓸 때 |
| tone | 'brand' \| 'neutral' \| 'warning' | 'brand' | 멤버 · 방문객/이용 중지 · 외부 참석자 |
| size | 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| '2xl' | 'md' | 24 · 28 · 32 · 36 · 44 · 56 |
| decorative | boolean | false | 옆에 이름이 보이면 true (두 번 읽히지 않게) |

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| Tone | `tone` | ✅ (소문자) | — |
| Size | `size` | ✅ | — |
| Initial (글자) | `name` (+ `initial`) | ❌ | 이름을 받아 첫 글자를 뽑아요. 낭독기에 이름을 알려 주려면 이름 전체가 필요해서예요. |

## 4. 쓰는 원칙

1. 외부 참석자는 warning, 이용 중지·방문객은 neutral.
2. 크기: 일정 참석자 sm, 멤버 목록 md, 사이드바 lg, 멤버 상세 xl, 내 정보 2xl.

## 5. 제대로 썼는지 확인하는 법

- **타입 검사** `npx tsc --noEmit`: 필수 prop이 빠지거나 정해지지 않은 값을 넣으면 오류가 나요.
- **검색**
  ```bash
  # 직접 만든 동그라미 이니셜
  grep -rn "borderRadius.*999\|border-radius: 999" src --include=*.tsx
  ```
- **리뷰 체크리스트**: [ ] 옆에 이름이 보이면 decorative인가

## 6. 정상 사용 예시

```tsx
<Avatar name="Isaac" size="md" />
<Avatar name="김민지" tone="warning" size="sm" />  {/* 외부 참석자 */}
```

## 7. 시스템을 우회하는 반례

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|
| `<span className="circle">L</span>` | 이름을 낭독기가 몰라요. | `<Avatar name="Lindy" />` |
| 옆에 이름이 있는데 decorative 없이 | "Lindy, Lindy"처럼 두 번 읽혀요. | `decorative` |

## 8. 접근성 요구사항

| 항목 | 요구사항 | 지금 상태 |
|---|---|---|
| 이름 | 혼자 있을 때 `role="img"` + `aria-label`(이름). | ✅ |
| 글자 대비 | 4.5:1 이상 | ✅ brand 5.11 · neutral 5.30 · warning 4.98 |

## 9. 알려진 문제와 할 일

1. xl 44px · 2xl 56px은 맞는 크기 변수가 없어 숫자예요.

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-18 | 첫 작성 (v0.5) |
