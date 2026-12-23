# Button 계약

> 이 문서는 Button을 **어떻게 가져와서, 어떤 값으로, 어떻게 써야 하는지**에 대한 약속이에요.
> 사람이든 AI 코딩 도구든 Button을 쓰기 전에 이 문서를 기준으로 삼아요. 문서와 코드가 다르면 코드를 고치거나 이 문서를 먼저 고쳐요.

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (v0.3, 2026-12-18) |
| Figma | `Button` 컴포넌트 세트 (Components 페이지 › Button, node `681:914`) · 144가지 |
| 코드 | `src/components/Button/Button.tsx`, `Button.module.css` |
| 먼저 필요한 것 | `src/tokens/tokens.css` (앱에서 한 번 불러오기), Pretendard 글꼴 |

---

## 1. 어디에서 가져오나

```tsx
// 앱 진입점에서 한 번만
import 'pretendard/dist/web/static/pretendard.css';
import './ui/tokens/tokens.css';

// 화면에서
import { Button } from './ui';                 // 권장: 묶음 입구
import type { ButtonProps, ButtonVariant, ButtonSize } from './ui';
```

- `./ui`는 `src` 폴더를 프로젝트에 넣은 위치예요. 위치가 다르면 경로만 바꿔요.
- `Button.module.css`를 직접 가져오거나 클래스 이름(`_button_xxx`)을 쓰지 않아요. 클래스 이름은 빌드마다 바뀌어요.

---

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 만들 수 있는 값 |
|---|---|---|---|
| `variant` | `'primary' \| 'secondary' \| 'ghost'` | `'primary'` | 주 동작(파랑 채움) · 보조(흰 바탕+테두리) · 낮은 강조(바탕 없음) |
| `danger` | `boolean` | `false` | 되돌릴 수 없는 동작(삭제·취소·중지)일 때 빨강 계열로 바뀜 |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 높이 32 · 36 · 40 · 48px |
| `loading` | `boolean` | `false` | 앞에 스피너가 붙고 클릭이 막힘. 폭은 글자에 따라 바뀜 |
| `disabled` | `boolean` | `false` | 비활성 색, 클릭·포커스 안 됨 |
| `iconStart` | `ReactNode` | 없음 | 글자 앞 아이콘 (크기 16·16·18·20px은 버튼이 맞춤) |
| `iconEnd` | `ReactNode` | 없음 | 글자 뒤 아이콘 |
| `children` | `ReactNode` | — | 버튼 글자 |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | HTML 기본값(submit)과 달리 `button`이 기본이라 폼이 실수로 제출되지 않음 |
| `ref` | `Ref<HTMLButtonElement>` | — | 포커스를 옮길 때 등 |
| 그 밖의 HTML 버튼 속성 | `onClick`, `aria-*`, `form` 등 | — | 그대로 전달 |

**조합 결과:** `variant` 3 × `danger` 2 × `size` 4 = 24가지 모양에, 상호작용 상태(마우스 올림·누름·키보드 포커스)와 `disabled`·`loading`이 더해져 Figma의 144가지와 같아요.

**값을 제한하는 방법:** `variant`, `size`는 TypeScript 유니언 타입이라 Figma에 없는 값(예: `variant="tertiary"`, `size="xs"`)을 쓰면 **빌드 전에 타입 오류**가 나요.

```tsx
<Button variant="tertiary">저장</Button>
// ❌ Type '"tertiary"' is not assignable to type 'ButtonVariant | undefined'.
```

---

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | Figma 값 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|---|
| Type (variant) | Primary · Secondary · Ghost | `variant`: `'primary' \| 'secondary' \| 'ghost'` | 이름만 다름 | HTML 버튼에 이미 `type`(button·submit·reset)이 있어서, 같은 이름을 쓰면 폼 동작과 모양이 한 속성에 섞여요. 값은 소문자로 1:1이에요. |
| Danger (variant) | false · true | `danger`: `boolean` | ✅ | — |
| Size (variant) | sm · md · lg · xl | `size` | ✅ | — |
| State (variant) | Default · Hover · Pressed · Focus | (prop 없음) CSS `:hover` · `:active` · `:focus-visible` | ❌ 코드에 없음 | 마우스·키보드가 만드는 상태라 브라우저가 판단해요. prop으로 만들면 실제 상태와 화면이 어긋날 수 있어요(마우스가 없는데 Hover로 그려지는 등). Figma의 이 값들은 **디자인 검토용**이에요. |
| State (variant) | Disabled | `disabled`: `boolean` | 쪼갬 | State 하나에 여러 값이 있지만 코드에서는 `disabled`와 `loading`이 **동시에 참일 수 있는 독립 조건**이라 각각 boolean으로 나눴어요. 둘 다 참이면 `disabled`가 우선이에요. |
| State (variant) | Loading | `loading`: `boolean` | 쪼갬 | 위와 같아요. Figma 설명대로 글자는 "…하는 중"으로 바꿔서 넘겨요. |
| Label (text) | 버튼 | `children` | 이름만 다름 | React에서 버튼 안 내용은 `children`으로 넘기는 게 관례예요. |
| Icon start (boolean) + Icon start swap (instance swap) | 켬/끔 + 아이콘 | `iconStart`: `ReactNode` | ❌ 두 개 → 하나 | Figma는 "보이기"와 "어떤 아이콘"을 따로 두지만, 코드에서는 아이콘을 넣으면 보이고 안 넣으면 안 보이게 하나로 합쳤어요. 켜 놓고 아이콘을 안 고르는 잘못된 조합이 생기지 않아요. |
| Icon end (boolean) + Icon end swap (instance swap) | 켬/끔 + 아이콘 | `iconEnd`: `ReactNode` | ❌ 두 개 → 하나 | 위와 같아요. |
| — | — | `type`, `ref`, HTML 속성 | 코드에만 | 폼 제출, 포커스 이동, 클릭 처리처럼 동작에 관한 것이라 Figma에 없어요. |

---

## 4. 쓰는 원칙

1. 한 화면에 `variant="primary"`는 **1개**를 권장해요. 사용자가 가장 먼저 할 일 하나만 파랑으로 둬요.
2. `danger`는 되돌릴 수 없는 동작에만 써요. `variant="primary" danger`(빨강 채움)는 **확인 창의 최종 버튼에만** 써요. 목록 안 삭제는 `variant="secondary" danger` 또는 `variant="ghost" danger`.
3. 로딩 중에는 글자를 "…하는 중"으로 바꿔요. 예: `기기 켜는 중`. 같은 버튼이 그 자리에서 로딩으로 바뀌어야 해요(다른 버튼으로 바꾸지 않음).
4. `size="xl"`은 창·페이지의 주 버튼에만 써요.
5. 다른 화면으로 **이동**하는 것은 버튼이 아니라 [`Link`](Link.md)예요. Button은 **동작**(저장, 시작, 삭제)에 써요.
6. 글자 없이 아이콘만 있는 버튼은 Button이 아니라 `IconButton`을 써요.
7. 콘텐츠 가장자리(패널 · 카드의 왼쪽 선)에 붙는 자리에는 Ghost Button을 두지 않아요. 바탕이 안 보여도 좌우 여백(sm 12px)이 있어서 글자가 안으로 밀려 정렬이 어긋나 보여요. 이동이면 `Link`, 동작이면 가장자리에서 떨어진 자리(오른쪽 끝 · 버튼 줄)에 둬요.

---

## 5. 제대로 썼는지 확인하는 법

### 자동 (지금 바로)
- **타입 검사**: `npx tsc --noEmit` — 없는 `variant`·`size` 값, 오타가 잡혀요.

### 검색으로 확인 (지금 바로, 리뷰 때)
```bash
# 1) 디자인 시스템 대신 HTML 버튼을 직접 쓴 곳 (src/ui 폴더는 제외)
grep -rn "<button" src --include=*.tsx | grep -v "src/ui/"

# 2) Button에 style로 색·크기를 덮어쓴 곳
grep -rnE "<Button[^>]*style=" src --include=*.tsx

# 3) 색을 숫자로 적은 곳 (토큰을 써야 함)
grep -rnE "#[0-9a-fA-F]{3,8}\b|rgb\(" src --include=*.css --include=*.tsx | grep -v "tokens.css"
```

### 리뷰 체크리스트
- [ ] 화면에 Primary 버튼이 1개인가
- [ ] Danger는 되돌릴 수 없는 동작에만 쓰였는가
- [ ] 로딩 중 글자가 "…하는 중"인가, 같은 버튼이 로딩으로 바뀌는가
- [ ] 이동은 링크, 동작은 버튼인가
- [ ] 아이콘만 있는 버튼이 IconButton인가
- [ ] 키보드(Tab → Enter/Space)만으로 누를 수 있고 파란 포커스 링이 보이는가

### 나중에 자동화 (진행표 6단계)
- ESLint `react/forbid-elements`로 `<button>`을 직접 쓰면 오류가 나게 해요.
  ```js
  // eslint.config.js (eslint-plugin-react 필요)
  rules: { 'react/forbid-elements': ['error', { forbid: [{ element: 'button', message: '<Button> 또는 <IconButton>을 쓰세요' }] }] }
  ```
- 확인 페이지(Storybook)에 접근성 검사(axe)를 붙여 대비·이름 누락을 자동으로 잡아요.

---

## 6. 정상 사용 예시

```tsx
// 회의 상태 영역의 주 동작
<Button onClick={startMeeting}>회의 시작</Button>

// 같은 버튼이 로딩으로 바뀜
<Button loading={isStarting} onClick={startMeeting}>
  {isStarting ? '기기 켜는 중' : '회의 시작'}
</Button>

// 보조 동작 + 뒤 아이콘
<Button variant="secondary" iconEnd={<IconChevronRight />} onClick={openSchedule}>전체 일정</Button>

// 확인 창의 최종 삭제 버튼
<Button variant="primary" danger onClick={remove}>삭제</Button>

// 폼 제출은 type을 명시
<Button type="submit">저장</Button>
```

## 7. 시스템을 우회하는 반례 (하지 마세요)

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|
| `<button className="blue-btn">저장</button>` | 토큰·상태·포커스 링·로딩이 모두 빠져요. 색이 바뀌어도 따라오지 않아요. | `<Button>저장</Button>` |
| `<Button style={{ background: '#3f57e0', height: 44 }}>` | 숫자 색·크기로 덮어써서 토큰과 Figma 크기 규칙을 깨요. | `size="lg"` 등 정해진 값만 써요. 새 크기가 필요하면 Figma부터 바꿔요. |
| `<Button className={styles.myPadding}>` | 클래스로 여백·색을 바꾸면 같은 버튼이 화면마다 달라져요. | `className`은 바깥 배치(여백 띄우기 등)에만 써요. |
| `<Button variant={'outline' as any}>` | 타입을 우회해 Figma에 없는 값을 넣어요. 화면에 아무 스타일도 안 붙어요. | 필요한 모양이 있으면 Figma에 추가한 뒤 코드에 반영해요. |
| `<div onClick={save}>저장</div>` | 키보드로 누를 수 없고 화면 낭독기가 버튼으로 읽지 않아요. | `<Button onClick={save}>저장</Button>` |
| `<Button><IconClose /></Button>` | 글자 없는 버튼은 이름이 없어서 화면 낭독기가 "버튼"이라고만 읽어요. | `<IconButton icon={<IconClose />} label="닫기" />` |
| `<Button disabled><Spinner />켜는 중</Button>` | 직접 만든 로딩은 포커스가 사라지고 회색으로 보여요. | `<Button loading>기기 켜는 중</Button>` |
| `<a href="/schedule"><Button>전체 일정</Button></a>` | 링크 안에 버튼이 들어가 키보드·낭독기 동작이 꼬여요. | 이동이면 [`Link`](Link.md)를 써요. |
| 패널 왼쪽 위 "‹ 목록으로"를 Ghost Button으로 만듦 | 버튼 여백 12px만큼 글자가 안으로 밀려 제목 · 정보 행과 왼쪽 선이 어긋나요. | [`Link`](Link.md) |
| 한 화면에 `variant="primary"` 여러 개 | 무엇을 먼저 할지 알 수 없어요. | 주 동작 하나만 primary, 나머지는 secondary·ghost |

---

## 8. 접근성 요구사항

| 항목 | 요구사항 | 지금 상태 |
|---|---|---|
| 역할·키보드 | 네이티브 `<button>`을 써서 Tab으로 이동, Enter·Space로 누를 수 있어야 해요. | ✅ 네이티브 `<button>` 사용 |
| 이름 | 보이는 글자가 곧 이름이에요. 글자가 없으면 Button을 쓰지 않아요(IconButton). | ✅ |
| 포커스 표시 | 키보드로 이동했을 때 2px 파란 링(`border/focus`)이 2px 떨어져 보여야 해요. 마우스 클릭 때는 안 보여요. | ✅ 링 대비 흰 바탕 5.75:1, 페이지 바탕 5.36:1 |
| 누르는 영역 | 최소 24×24px 이상이어야 해요(WCAG 2.2 · 2.5.8). | ✅ 가장 작은 sm이 32px |
| 글자 대비 | 버튼 글자는 14px SemiBold라 "큰 글자"(14pt=약 18.7px 굵게)가 아니므로 **4.5:1 이상**이 필요해요(WCAG 1.4.3). 비활성 버튼은 예외예요. | ⚠️ 아래 표 참고 |
| 로딩 | `aria-busy="true"`, `aria-disabled="true"`로 진행 중임을 알리고, 포커스는 유지해요. 끝나면 결과를 문구나 스낵바로 알려요. | ✅ 버튼 쪽 구현 완료 (결과 알림은 화면에서) |
| 비활성 | `disabled`는 포커스를 받지 않아요. 왜 못 누르는지 설명이 필요하면 버튼 옆 문구로 알려요. | ✅ |
| 움직임 | 움직임 줄이기 설정(`prefers-reduced-motion`)이면 스피너를 느리게 돌려요. | ✅ |
| 폼 | 폼 안에서 제출하지 않는 버튼은 `type="button"`(기본값). 제출 버튼만 `type="submit"`. | ✅ 기본값 button |

### 글자 대비 (v2 토큰 기준, 계산값)

| 조합 | 대비 | 결과 |
|---|---|---|
| Primary 흰 글자 / 파랑 #3F57E0 (기본·올림·누름) | 5.75 · 6.93 · 8.45 | ✅ |
| Primary Danger 흰 글자 / 빨강 #D4212D · 올림 #B01F28 · 누름 #921A21 | 5.18 · 6.83 · 8.78 | ✅ (v0.3에서 고침, 이전 4.40) |
| Secondary 글자 #131C29 / 흰 바탕 (기본·올림) | 17.1 · 16.4 | ✅ |
| Secondary Danger 글자 #D4212D / 흰 바탕 · 올림 #FFEFEF | 5.18 · 4.65 | ✅ |
| Secondary·Ghost Danger 누름: 글자 #B01F28 / #FED1D0 | 4.96 | ✅ (v0.3에서 고침, 이전 3.76) |
| Ghost 글자 #3B4A5E / 흰 바탕 · 페이지 바탕 | 9.02 · 8.41 | ✅ |

---

## 9. 알려진 문제와 할 일

1. 이동용 링크 버튼이 없어요. 필요하면 별도 컴포넌트로 추가해요.
2. 스피너 회전 속도(0.8초)는 Figma에 움직임 변수가 없어 CSS에 숫자로 적었어요.

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-18 | 첫 작성 (v0.2) |
| 2026-12-18 | v0.3: Danger 버튼 대비 수정(기본 red/700 · 올림 red/800 · 누름 red/900), 보조·고스트 Danger 누름 글자 red/800, 아이콘 16px을 `size/16` 토큰으로 |
