# Stepper 계약

> 숫자를 한 칸씩 줄이고 늘리는 칸(− 값 +)이에요. 반복 주기, 일수, 공조 온도처럼 **범위가 정해진 숫자**에 써요.

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (v0.4, 2026-12-18) |
| Figma | `Stepper` 컴포넌트 세트 (Components 페이지 › Small parts, node `881:887`) · 4가지 |
| 코드 | `src/components/Stepper/Stepper.tsx`, `Stepper.module.css` |
| 먼저 필요한 것 | `tokens.css`(새 글자 토큰 `--font-body-xl-semibold` 포함), 아이콘 `IconMinus`·`IconPlus` |
| 쓰이는 곳 | Boxed: 반복 일정 창(사용자 지정 주기), 운영 관리의 일수 설정 · Inline: 기기 카드 공조 온도(`Row/Device` Temperature) |

## 1. 어디에서 가져오나

```tsx
import { Stepper } from './ui';
import type { StepperProps } from './ui';
```

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 만들 수 있는 값 |
|---|---|---|---|
| `label` 또는 `aria-labelledby` | `string` | **둘 중 하나 필수** | 무엇의 값인지(예: "설정 온도"). 둘 다 주거나 둘 다 빼면 타입 오류 |
| `value` | `number` | 없음 | 화면이 값을 관리할 때 |
| `defaultValue` | `number` | `0` | 스테퍼가 스스로 기억할 때 처음 값 |
| `onValueChange` | `(value: number) => void` | — | 바뀐 값 |
| `min` · `max` | `number` | 제한 없음 | 끝에 닿으면 그쪽 버튼이 막혀요 |
| `step` | `number` | `1` | 한 번에 바뀌는 양(예: 0.5도) |
| `formatValue` | `(value: number) => string` | 숫자 그대로 | 보이는 글자이자 낭독기가 읽는 값(예: `v => \`${v}°C\``) |
| `appearance` | `'boxed' \| 'inline'` | `'boxed'` | 테두리 칸 102×38 · 너비를 채우는 줄(높이 24) |
| `disabled` | `boolean` | `false` | 전체 40% 흐림, 조작·Tab 이동 안 됨 |
| `decrementLabel` · `incrementLabel` | `string` | "{label} 줄이기" · "{label} 늘리기" | − + 버튼 이름 |
| HTML 속성 | `id`, `className`, `style` 등 | — | 바깥 `<div>`에 전달. Boxed 너비는 `style`/`className`으로 넓혀요(운영 관리 178px) |

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| Style (Boxed · Inline) | `appearance` | 이름만 다름 | `style`은 React의 인라인 스타일 속성이라 겹치지 않게 했어요. |
| State=Disabled | `disabled` | ✅ | — |
| Value (글자) | `value`·`defaultValue`(숫자) + `formatValue` | ❌ 하나 → 둘 | Figma는 "24°C"를 글자로 넣지만, 코드는 숫자로 받아야 늘리고 줄이고 범위를 지킬 수 있어요. 단위는 `formatValue`가 붙여요. |
| (없음) | `min` · `max` · `step` | 코드에만 | 끝에서 한쪽 버튼만 막히는 상태는 Figma 변형으로 만들지 않았어요(값마다 경우가 달라서). 막힌 아이콘은 `text/neutral/disabled` 색이에요. |
| (없음) | `onValueChange` | 코드에만 | 동작이라 Figma에 없어요. |
| 인스턴스가 놓인 곳의 이름 | `label` (필수) | 코드에서 필수 | 낭독기가 "설정 온도, 24°C"처럼 읽으려면 이름이 있어야 해요. |
| Hover·키보드 포커스 | CSS 상태 | ❌ | Boxed 버튼 바탕은 `background/neutral/tertiary`(같은 줄 구간 선택과 같은 회색), 올림은 `background/neutral/hover`, Inline 버튼 올림은 아이콘이 `text/neutral/primary`로 진해져요. 포커스 링은 다른 컴포넌트와 같아요. |

## 4. 쓰는 원칙

1. 범위가 정해진 **작은 숫자**에만 써요. 0~1000처럼 넓은 범위나 정확한 숫자를 쳐 넣어야 하면 입력칸(Input)을 써요.
2. 단위는 값 안에 붙여요(`formatValue`). 옆에 따로 "°C"를 쓰지 않아요.
3. 기기 카드에서는 `appearance="inline"`, 창·설정 화면에서는 기본(Boxed).
4. 기기가 꺼져 있거나 바뀌는 중(켜는 중)이면 `disabled`. 기기 카드 규칙과 같아요.
5. `min`·`max`를 꼭 줘요. 공조 온도라면 기기가 받는 범위(예: 18~30)를 그대로.

## 5. 제대로 썼는지 확인하는 법

- **타입 검사** `npx tsc --noEmit`: 이름(`label`/`aria-labelledby`)이 없거나, `appearance="outlined"`처럼 없는 값이면 오류가 나요. `value`에 글자(`"24°C"`)를 넣어도 오류예요.
- **검색**
  ```bash
  # 범위 없이 쓴 스테퍼 (min·max 확인 필요)
  grep -rnP "<Stepper(?![^>]*\bmin=)[^>]*>" src --include=*.tsx
  # 직접 만든 − + 조합
  grep -rnE "IconMinus|IconPlus" src --include=*.tsx | grep -v "src/components/Stepper"
  ```
- **화면 확인**: 값에 Tab으로 들어가 ↑↓, Home, End를 눌러 봐요. − + 버튼에는 Tab이 멈추지 않아야 해요.
- **리뷰 체크리스트**: [ ] 낭독기가 "설정 온도, 스핀 버튼, 24°C"처럼 읽는가 [ ] 끝값에서 버튼이 흐려지는가 [ ] 단위가 값 안에 붙었는가

## 6. 정상 사용 예시

```tsx
// 기기 카드 공조 온도
<Stepper
  appearance="inline"
  label="설정 온도"
  value={temp}
  onValueChange={setTemp}
  min={18}
  max={30}
  formatValue={(v) => `${v}°C`}
  disabled={!isOn || isChanging}
/>

// 반복 일정: 2주마다
<Stepper label="반복 주기(주)" defaultValue={2} min={1} max={52} />

// 운영 관리: 보관 일수, 넓은 칸
<Stepper label="보관 기간" value={days} onValueChange={setDays} min={0} max={30} formatValue={(v) => `${v}일`} style={{ width: 178 }} />
```

## 7. 시스템을 우회하는 반례

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|
| `<button>−</button><span>{t}°C</span><button>+</button>` | 키보드(↑↓)·낭독기 값·범위 처리가 모두 빠져요. | `<Stepper appearance="inline" … />` |
| `<Stepper label="온도" defaultValue={24} />` + 옆에 `<span>°C</span>` | 낭독기가 "24"만 읽고 단위를 몰라요. | `formatValue={(v) => \`${v}°C\`}` |
| `<Stepper label="온도" value={24} />` (바꾸는 함수 없음) | 눌러도 안 바뀌어요. | `onValueChange`를 주거나 `defaultValue` |
| `<Stepper label="온도" … />` 범위 없음 | −10°C, 99°C까지 내려가고 올라가요. | `min`·`max` |
| `<Stepper style={{ height: 44 }} …/>` | Figma에 없는 높이예요. | 높이는 바꾸지 않아요. 너비만 넓혀요 |

## 8. 접근성 요구사항

WAI-ARIA APG Spinbutton 패턴을 따라요.

| 항목 | 요구사항 | 지금 상태 |
|---|---|---|
| 역할·값 | 값 요소가 `role="spinbutton"`이고 `aria-valuenow`·`aria-valuemin`·`aria-valuemax`를 가져요. 숫자만으로 뜻이 부족하면 `aria-valuetext`. | ✅ `formatValue` 글자가 숫자와 다르면 `aria-valuetext`로 |
| 이름 | 보이는 이름이 있으면 `aria-labelledby`, 없으면 `aria-label` | ✅ 타입으로 둘 중 하나를 강제 |
| 키보드 | ↑ 늘리기, ↓ 줄이기, Home 최솟값, End 최댓값 | ✅ 브라우저에서 확인 (24→25→23, End 30, Home 18) |
| Tab 순서 | 값만 Tab에 들어가고, − + 버튼은 `tabindex="-1"`로 빠져요(터치·음성 보조기기용으로는 남음) | ✅ Boxed 값에서 Tab → 다음 스테퍼의 값으로 이동, 비활성 칸은 건너뜀 |
| 끝값 | 끝에 닿은 버튼은 `aria-disabled="true"`, 눌러도 안 바뀜 | ✅ |
| 버튼을 눌러도 포커스 유지 | 마우스로 − +를 눌러도 포커스가 값에 남아 키를 이어 쓸 수 있어요 | ✅ |
| 포커스 표시 | 2px 파란 링 (Boxed는 칸 전체, Inline은 값 둘레) | ✅ 링 대비 5.75:1 |
| 누르는 영역 | 최소 24×24px | ✅ Boxed 32×36 · Inline 24×24(딱 최소) |
| 아이콘 대비 | 3:1 이상 | ✅ Boxed 8.62(올림 8.16) · Inline 9.02 · 끝값의 막힌 아이콘 2.32는 비활성이라 예외 |
| 값 글자 대비 | 4.5:1 이상 | ✅ 17.13 |
| 칸 테두리 | Boxed 테두리는 흰 바탕과 1.31:1이에요. 칸은 회색 버튼 바탕과 진한 − + 아이콘(8.6:1)으로 알아볼 수 있어 테두리만으로 구분하지 않아요. | 참고 |

## 9. 알려진 문제와 할 일

1. 길게 누르면 계속 바뀌는 동작(자동 반복)이 없어요. 필요하면 다음 버전에서.
2. 숫자를 직접 쳐 넣을 수 없어요(APG에서 선택 사항). 넓은 범위가 필요하면 Input을 써요.
3. Page Up/Down(큰 단계)은 넣지 않았어요(APG에서 선택 사항).
4. 비활성 40%는 Figma에 변수가 없어 CSS에 숫자로 적었어요(Switch와 같음).
5. 공간 탭 화면(2-x, 6-x)의 기기 카드는 컴포넌트가 아니라 직접 그린 프레임이에요. 화면에는 이번 Stepper 변경이 따라가지 않아요. 화면 조립 단계(진행표 31번)에서 `Row/Device` 인스턴스로 바꿀 때 함께 정리돼요.

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-18 | 첫 작성 (v0.4). Figma Stepper를 Style(Boxed·Inline) × State(Default·Disabled) 세트로 정리, − + 글자를 아이콘으로, 기기 카드 온도를 Stepper(Inline)로 교체. 글자 스타일 `body/xl/semibold`(18/24) 추가 |
