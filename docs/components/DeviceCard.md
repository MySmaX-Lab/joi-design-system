# DeviceCard 계약

> 공간 상세의 기기 카드(조명·디스플레이·공조)예요. 상태 글자는 '전원 상태 · 모드' 규칙을 따라요.

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (v0.5, 2026-12-18) |
| Figma | `Row/Device` (node `756:10807`) |
| 코드 | `src/components/DeviceCard/` |
| 먼저 필요한 것 | `Switch`, `Stepper`, 아이콘 |
| 쓰이는 곳 | 공간 상세 기기 영역(1-x, 2-x, 6-x) |

## 1. 어디에서 가져오나

```tsx
import { DeviceCard } from './ui';
import type { DeviceCardProps } from './ui';
```

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 만들 수 있는 값 |
|---|---|---|---|
| type | 'readonly' \| 'brightness' \| 'toggle' \| 'temperature' | **필수** | 보기만 · 밝기 막대 · 켜고 끄기 · 온도 |
| state | 'on' \| 'off' \| 'changing' \| 'error' | **필수** | 켜짐 · 꺼짐 · 바뀌는 중 · 응답 없음 |
| name · icon · status | string · ReactNode · string | **필수** | 이름, 아이콘, '켜짐 · 60%' |
| onPowerChange | (on: boolean) => void | — | 스위치 (readonly는 없음) |
| brightness · onBrightnessChange | number(0~100) · fn | 0 | 밝기 (10% 단위) |
| temperature · onTemperatureChange · min · max | number · fn | 24 · 18 · 30 | 설정 온도 |

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| Type (ReadOnly · Brightness · Toggle · Temperature) | `type` | ✅ (소문자) | — |
| State (On · Off · Changing · Error) | `state` | ✅ (소문자) | Error는 빨간 아이콘 칸·상태 글자, 스위치는 꺼진 모양이지만 눌러서 다시 켤 수 있어요. |
| (이름·아이콘·상태 글자를 인스턴스에서 덮어쓰던 것) | `name` · `icon` · `status` | 코드에서 필수 | 카드마다 다른 내용이라 prop으로 받아요. |
| 안쪽 Switch · Stepper · 밝기 막대 | `onPowerChange` · `onTemperatureChange` · `onBrightnessChange` | ❌ | Figma는 모양만, 코드는 동작까지. Changing일 때 스위치를 막고(40%), Off·Changing일 때 온도·밝기를 막아요. |

## 4. 쓰는 원칙

1. 상태 글자는 '전원 상태 · 모드'(켜짐 · 자동, 켜짐 · 60%, 켜짐 · 24°C, 꺼짐, 켜는 중)로 써요.
2. 반영이 끝날 때까지 `state="changing"`으로 두고, 끝나면 on/off로 바꿔요.
3. 기기가 응답하지 않으면 `state="error"` + `status="응답 없음"`(6-1 화면).
4. 업무 공간처럼 관리자가 제어하는 곳은 `type="readonly"`.
5. 한 줄의 카드는 같은 높이로 맞춰요(그리드 행 높이를 맞추면 돼요).

## 5. 제대로 썼는지 확인하는 법

- **타입 검사** `npx tsc --noEmit`: 필수 prop이 빠지거나 정해지지 않은 값을 넣으면 오류가 나요.
- **검색**
  ```bash
  # 기기 카드를 직접 만든 곳
  grep -rn "켜짐 ·" src --include=*.tsx | grep -v DeviceCard
  ```
- **리뷰 체크리스트**: [ ] 상태 글자가 '전원 상태 · 모드'인가 [ ] 바뀌는 중에 스위치가 막히는가

## 6. 정상 사용 예시

```tsx
<DeviceCard type="toggle" state={display} name="디스플레이" icon={<IconMonitor />}
  status={display === 'changing' ? '켜는 중' : display === 'on' ? '켜짐' : '꺼짐'}
  onPowerChange={setDisplayPower} />
<DeviceCard type="temperature" state="on" name="공조" icon={<IconSnowflake />} status="켜짐 · 냉방"
  temperature={temp} onTemperatureChange={setTemp} onPowerChange={setAc} />
```

## 7. 시스템을 우회하는 반례

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|
| `status="ON (auto)"` | 규칙과 다른 글자예요. | `status="켜짐 · 자동"` |
| 바뀌는 중인데 `state="on"` | 반영 전에 또 눌러 요청이 겹쳐요. | `state="changing"` |
| `<div className="device">…<Switch/>…</div>` | 이름 연결·막힘 규칙이 빠져요. | `<DeviceCard … />` |

## 8. 접근성 요구사항

| 항목 | 요구사항 | 지금 상태 |
|---|---|---|
| 이름 | 스위치·온도·밝기 모두 기기 이름으로 연결돼요("조명, 스위치, 켜짐"). | ✅ `aria-labelledby` |
| 바뀌는 중 | 카드에 `aria-busy`, 상태 글자는 `aria-live="polite"`라 "켜는 중"이 읽혀요. | ✅ |
| 밝기 막대 | 네이티브 슬라이더라 ←→로 10%씩, 값은 "60%"로 읽혀요. | ✅ |
| 밝기 채움 대비 | 조작 요소의 상태 표시는 3:1 이상이 좋아요. | ⚠️ 1.56:1 — 값은 글자로도 보여 줘서 정보는 전달돼요(질문 모음 5번) |
| 포커스 표시 | 2px 파란 링 | ✅ 링 대비 5.75:1 |

## 9. 알려진 문제와 할 일

1. 밝기 막대 채움 대비(질문 모음 5번).
2. 아이콘 타일 34px, 막대 모서리 6px, 채움 30%는 Figma 변수가 없어 숫자예요.

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-18 | 첫 작성 (v0.5) |
