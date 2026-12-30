# Sidebar 계약

> 왼쪽 사이드바예요. 로고 · 메뉴 · 아래 프로필.

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (v0.5, 2026-12-18) |
| Figma | `Sidebar` (node `734:815`) |
| 코드 | `src/components/Sidebar/` (`menus.tsx`에 메뉴 두 가지) |
| 먼저 필요한 것 | `NavItem`, `Avatar`, JOI 로고 그림 |
| 쓰이는 곳 | 모든 PC 화면 |

## 1. 어디에서 가져오나

```tsx
import { Sidebar } from './ui';
import type { SidebarProps } from './ui';
```

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 만들 수 있는 값 |
|---|---|---|---|
| items | SidebarItem[] | **필수** | `sidebarMenus.staff`(홈 · 일정 · 공간) · `.admin`(홈 · 일정 · 공간 · 자동화 · 관리자) 또는 직접 |
| current | string | 없음 | 고른 메뉴의 key |
| profile | { name, role } | **필수** | 아래 프로필 |
| onNavigate | (key) => void | 없음 | 주면 링크 대신 이 함수로 이동 |

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| Menu (Staff · Admin) | `items` (+ `sidebarMenus`) | ❌ | 메뉴 구성을 고정 변형 대신 배열로 받아요. 두 가지 기본 구성은 `sidebarMenus`로 준비했어요. |
| Item의 Selected | `current` | ❌ | 메뉴마다 켜는 대신 key 하나로 정해요. 하나만 고를 수 있어요. |
| Name · Role (글자) + Avatar | `profile` | ❌ 묶음 | 아바타는 이름에서 만들어요. |

## 4. 쓰는 원칙

1. 권한에 맞는 메뉴 구성을 써요(직원 · 관리자).
   - 직원: 홈 · 일정 · 공간
   - 관리자: 홈 · 일정 · 공간 · 자동화 · 관리자
   - 근태 · 업무 · 메신저는 메뉴에서 뺐어요(업무는 일정 탭의 '할 일'로 합침). 불편 접수(요청)는 메뉴가 아니라 화면 위쪽 버튼이에요.
2. 화면 높이를 채워요(부모 높이 100%).

## 5. 제대로 썼는지 확인하는 법

- **타입 검사** `npx tsc --noEmit`: 필수 prop이 빠지거나 정해지지 않은 값을 넣으면 오류가 나요.
- **리뷰 체크리스트**: [ ] 권한에 맞는 메뉴인가 [ ] current가 지금 페이지와 맞는가

## 6. 정상 사용 예시

```tsx
<Sidebar items={[...sidebarMenus.admin]} current="admin" profile={{ name: '오피스 관리자', role: '전체 관리자' }} />
```

## 7. 시스템을 우회하는 반례

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|
| 메뉴를 `<div>`로 직접 나열 | 이동·고름 규칙이 빠져요. | `<Sidebar … />` |

## 8. 접근성 요구사항

| 항목 | 요구사항 | 지금 상태 |
|---|---|---|
| 구조 | `<nav aria-label="주 메뉴">` 안의 `<ul>`. | ✅ |
| 로고 | `alt="JOI"` | ✅ |
| 포커스 표시 | 2px 파란 링 | ✅ 링 대비 5.75:1 |

## 9. 알려진 문제와 할 일

없음.

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-18 | 첫 작성 (v0.5) |
| 2026-12-30 | 메뉴 정리: 직원 홈 · 일정 · 공간, 관리자 홈 · 일정 · 공간 · 자동화 · 관리자. `sidebarMenus.staffMessenger` 삭제, `IconNavAutomation` 추가 |
