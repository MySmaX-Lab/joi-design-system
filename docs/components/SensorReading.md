# SensorReading 계약

> 온도·습도·CO₂ 같은 센서 숫자를 크게 보여 주는 카드예요. 누를 수 없어요.

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (v0.5, 2026-12-18) |
| Figma | `Row/SensorReading` (node `747:2157`) |
| 코드 | `src/components/SensorReading/` |
| 먼저 필요한 것 | `tokens.css` |
| 쓰이는 곳 | 업무 공간 상세(1-1~1-3) |

## 1. 어디에서 가져오나

```tsx
import { SensorReading } from './ui';
import type { SensorReadingProps } from './ui';
```

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 만들 수 있는 값 |
|---|---|---|---|
| label | string | **필수** | 항목 이름 (온도, 습도, CO₂) |
| value | string \| number | **필수** | 측정값 (24.1) |
| unit | string | 없음 | 단위 (°C, %, ppm) |
| status | string | 없음 | 있으면 오른쪽 위에 보여요 (높음, 확인 중) |
| statusTone | 'danger' \| 'neutral' | 'danger' | 빨강(기준 벗어남) · 회색(수신 지연) |
| HTML 속성 | `id`, `className` 등 | — | `<dl>`에 전달 |

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| Label · Value · Unit (글자) | `label` · `value` · `unit` | ✅ | — |
| Show status (boolean) + Status (글자) | `status` | ❌ 둘 → 하나 | 글자를 주면 보이고 없으면 숨겨요. 켜 놓고 글자를 비우는 조합이 생기지 않아요. |
| (상태 글자 색, 화면에서 덮어쓰던 것) | `statusTone` | 코드에만 | Figma 설명의 '높음(빨강) / 확인 중(회색)' 규칙을 값으로 정했어요. |

## 4. 쓰는 원칙

1. 기준을 벗어났거나 수신이 늦을 때만 `status`를 줘요. 평소에는 비워요.
2. 숫자는 화면에서 소수점 자리를 정해서 넘겨요(온도 1자리, CO₂ 0자리).
3. 세 개(온도·습도·CO₂)를 같은 너비로 나란히 둬요.

## 5. 제대로 썼는지 확인하는 법

- **타입 검사** `npx tsc --noEmit`: 필수 prop이 빠지거나 정해지지 않은 값을 넣으면 오류가 나요.
- **검색**
  ```bash
  # 상태 색을 직접 칠한 곳
  grep -rn "<SensorReading[^>]*style=" src --include=*.tsx
  ```
- **리뷰 체크리스트**: [ ] 상태 글자만 읽어도 무엇이 문제인지 알 수 있는가 [ ] 단위가 `unit`으로 따로 들어갔는가

## 6. 정상 사용 예시

```tsx
<SensorReading label="온도" value={24.1} unit="°C" status="높음" />
<SensorReading label="CO₂" value="—" unit="ppm" status="확인 중" statusTone="neutral" />
```

## 7. 시스템을 우회하는 반례

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|
| `<SensorReading label="온도" value="24.1°C" />` | 단위가 숫자와 같은 크기로 붙어요. | `unit="°C"` |
| `<SensorReading … status="높음" style={{ color: "red" }} />` | Figma에 없는 색이에요. | `statusTone` |
| 상태 없이 빨간 글자로 숫자 칠하기 | 색만으로 상태를 전해요. | `status="높음"` |

## 8. 접근성 요구사항

| 항목 | 요구사항 | 지금 상태 |
|---|---|---|
| 구조 | 이름-값 쌍이라 `<dl>`(정의 목록)로 써서 낭독기가 "온도, 24.1 °C"처럼 읽어요. | ✅ |
| 글자 대비 | 작은 글자 4.5:1 이상 | ✅ 이름 5.86 · 숫자 17.13 · 높음 5.18 |
| 색에만 의존하지 않기 | 상태는 글자로 전해요. | ✅ |

## 9. 알려진 문제와 할 일

1. 수신 지연 회색 글자는 `text/neutral/tertiary`로 정했어요(Figma 설명에 색 지정이 없어서).

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-18 | 첫 작성 (v0.5) |
