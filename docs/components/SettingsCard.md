# SettingsCard 계약

> 설정 카드 한 틀이에요. 5종은 내용만 바꿔 넣어요.

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (v0.5, 2026-12-18) |
| Figma | `Card/Settings/* 5종` (node `752:11809 …`) |
| 코드 | `src/components/SettingsCard/` |
| 먼저 필요한 것 | `tokens.css` |
| 쓰이는 곳 | 설정 |

## 1. 어디에서 가져오나

```tsx
import { SettingsCard } from './ui';
import type { SettingsCardProps } from './ui';
```

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 만들 수 있는 값 |
|---|---|---|---|
| icon · title | — | **필수** | — |
| status | { label, tone } | — | — |
| actions | ReactNode | — | 오른쪽 버튼 |
| note | string | — | 오른쪽 안내 |
| footerAction | { label, onClick } | — | › 글자 버튼 |

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| 5개 카드 | `SettingsCard` + 내용 | ❌ | 같은 틀이라 하나로 묶었어요. |

## 4. 쓰는 원칙

1. 내용은 InfoList · ApiKeyList.
2. 제목 줄과 표 사이는 구분선 없이 12px(관리자 표 카드와 같음), 표와 아래 버튼 줄 사이는 14px.

## 5. 제대로 썼는지 확인하는 법

- **타입 검사** `npx tsc --noEmit`: 필수 prop이 빠지거나 정해지지 않은 값을 넣으면 오류가 나요.
- **리뷰 체크리스트**: [ ] 목록 머리(열 이름)가 따로 있으면 열 너비가 같은가

## 6. 정상 사용 예시

```tsx
<SettingsCard icon={<LogoSlack />} title="Slack" status={{ label: '설정 완료', tone: 'success' }} actions={<Button variant="secondary">연결 테스트</Button>}>
  <InfoList><InfoItem label="Client ID">…</InfoItem></InfoList>
</SettingsCard>
```

## 7. 시스템을 우회하는 반례

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|

## 8. 접근성 요구사항

| 항목 | 요구사항 | 지금 상태 |
|---|---|---|
| 제목 | `<h2>` | ✅ |
| 안내 글자 | 4.5:1 | ✅ muted 3.77 — 캡션 완화 규칙(12px 보조 글자, 2026-12-22) |

## 9. 알려진 문제와 할 일

없음.

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-18 | 첫 작성 (v0.5) |
