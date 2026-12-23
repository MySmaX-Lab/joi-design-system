# Link 계약

> 다른 화면 · 목록으로 **이동**하는 글자 링크예요. 예: `‹ 12월 23일 목록`, `전체 보기 ›`. 안쪽 여백이 0이라 글자 · 아이콘이 콘텐츠 선에 바로 맞아요.

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (2026-12-23) |
| Figma | `Link` 컴포넌트 세트 (Components 페이지 › Link, node `1000:1118`) · 6가지 |
| 코드 | `src/components/Link/Link.tsx`, `Link.module.css` · Code Connect `figma/Link.figma.ts` |
| 먼저 필요한 것 | `tokens.css`, 아이콘(`src/icons`) |

## 0. 코드

```tsx
import { Link, IconChevronLeft } from '@mysmax-lab/joi-design-system';

<Link iconStart={<IconChevronLeft />} onClick={backToList}>12월 23일 목록</Link>   // 같은 화면 안 이동 → <button>
<Link tone="brand" href="/schedule">전체 보기</Link>                            // 주소 이동 → <a>
```

| prop | 타입 | 기본값 | 설명 |
|---|---|---|---|
| `children` | `ReactNode` | **필수** | 링크 글자 |
| `href` | `string` | — | 있으면 `<a>`, 없으면 `<button type="button">` |
| `tone` | `'neutral' \| 'brand'` | `'neutral'` | Figma Tone |
| `iconStart` · `iconEnd` | `ReactNode` | — | 16px 아이콘. Figma Icon start/end + swap |

## 1. Figma 속성

| 속성 | 값 | 설명 |
|---|---|---|
| Label (text) | 글자 | 링크 글자 |
| Icon start (boolean) + Icon start swap | 켬/끔 + 아이콘 | 기본 켬, `chevron-left` |
| Icon end (boolean) + Icon end swap | 켬/끔 + 아이콘 | 기본 끔, `chevron-right` |
| Tone (variant) | Neutral · Brand | Neutral: 패널 안 이동(기본) · Brand: 본문 안에서 강조할 이동 |
| State (variant) | Default · Hover · Focus | 디자인 검토용. Hover는 밑줄, Focus는 초점 테두리 |

크기: 글자 `body/sm/semibold`, 아이콘 16px, 아이콘-글자 간격 2px, 안쪽 여백 0.

## 2. 쓰는 원칙

1. **이동은 Link, 동작은 Button.** 저장 · 삭제 · 시작은 Button, 목록으로 돌아가기 · 전체 보기는 Link를 써요.
2. **콘텐츠 가장자리에 붙는 요소는 안쪽 여백이 0인 것을 써요.** Ghost Button은 바탕이 보이지 않아도 좌우 여백(sm 12px)이 있어서, 패널 왼쪽 선에 두면 글자가 12px 안으로 밀려 정렬이 어긋나 보여요.
3. 정렬 기준은 아이콘의 16px 상자예요. 상자 왼쪽을 콘텐츠 선(제목 · 정보 행 시작)에 맞춰요.
4. 한 줄에 Link와 IconButton(닫기 등)을 같이 둘 때는 `space-between`으로 양 끝에 붙여요.

## 3. 시스템을 우회하는 반례 (하지 마세요)

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|
| 목록으로 돌아가기를 Ghost Button으로 만듦 | 버튼 여백만큼 글자가 안으로 밀려 왼쪽 정렬이 어긋나요. 이동인데 버튼으로 읽혀요. | `Link` |
| Ghost Button을 음수 위치로 빼서 맞춤 | 화면마다 숫자를 따로 맞춰야 하고, 크기가 바뀌면 다시 어긋나요. | `Link` |
| `<a href><Button>…</Button></a>` | 링크 안에 버튼이 들어가 키보드 · 낭독기 동작이 꼬여요. | `Link` |

## 4. 접근성 요구사항

- 주소가 바뀌는 이동은 `<a href>`, 같은 화면 안에서 보기만 바뀌는 이동(패널의 '‹ 목록')은 `<button>`으로 그려요 — `href` 유무로 자동. 포커스 테두리가 보여야 해요.
- 아이콘은 꾸밈이라 낭독기에서 숨겨요. 글자만으로 갈 곳이 드러나게 써요(예: "목록" 대신 "12월 23일 목록").

## 바뀐 기록

- 2026-12-23: Figma에 추가. 일정 상세 패널의 "목록으로" Ghost Button을 Link로 바꿈.
