# InfoItem 계약

> 라벨 · 값 한 줄이에요. `InfoList`(dl) 안에 넣어요.

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (v0.5, 2026-12-18) |
| Figma | `Row/InfoItem` (node `745:8604`) |
| 코드 | `src/components/InfoItem/` |
| 먼저 필요한 것 | `tokens.css` |
| 쓰이는 곳 | 설정 카드, 오피스 정보 |

## 1. 어디에서 가져오나

```tsx
import { InfoItem } from './ui';
import type { InfoItemProps } from './ui';
```

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 만들 수 있는 값 |
|---|---|---|---|
| label · children | ReactNode | **필수** | 라벨(dt) · 값(dd) |
| link | { label, href?, onClick? } | — | 값 옆 링크(지도 보기) |

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| 1. 라벨 · 2. 값 | `label` · `children` | ✅ | — |
| Show link | `link` | ❌ | 주면 보여요. |

## 4. 쓰는 원칙

1. 라벨은 짧게, 값이 길면 줄바꿈돼요.

## 5. 제대로 썼는지 확인하는 법

- **타입 검사** `npx tsc --noEmit`: 필수 prop이 빠지거나 정해지지 않은 값을 넣으면 오류가 나요.
- **리뷰 체크리스트**: [ ] 목록 머리(열 이름)가 따로 있으면 열 너비가 같은가

## 6. 정상 사용 예시

```tsx
<InfoList><InfoItem label="주소" link={{ label: '지도 보기', href: mapUrl }}>서울특별시 관악구 관악로 1</InfoItem></InfoList>
```

## 7. 시스템을 우회하는 반례

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|

## 8. 접근성 요구사항

| 항목 | 요구사항 | 지금 상태 |
|---|---|---|
| 목록 | `<dl>` · `<dt>` · `<dd>` | ✅ |
| 라벨 글자 | 4.5:1 | ✅ 5.86 |

## 9. 알려진 문제와 할 일

1. 라벨 칸 104px, 줄 21px은 Figma 격자 숫자예요.

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-18 | 첫 작성 (v0.5) |
