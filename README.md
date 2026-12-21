# JOI Design System (React)

JOI Office 디자인 시스템을 React 코드로 옮긴 저장소예요. 패키지 이름은 `@mysmax-lab/joi-design-system`이고 GitHub Packages(회사 안에서만 보이는 창고)로 나눠 줘요. 모든 값은 Figma 파일(`ANI8mhqiZ2X47LAFzmAsVw`)과 맞춰 두었어요.

| 들어 있는 것 | Figma | 상태 |
|---|---|---|
| 디자인 토큰 `tokens.css` (133개 + 글자 19 · 그림자 6) | 변수·글자 스타일·그림자 스타일 | ✅ `npm run sync:tokens`로 다시 만들어요 |
| 아이콘 (`IconPlus` 등 + `LogoSlack`) | Components 페이지 `Icon/*` · `Logo/*` | ✅ `npm run sync:icons` · 매주 자동 PR (`.github/workflows/sync-icons.yml`) |
| 컴포넌트 59개 | Components 페이지 | ✅ 목록: [docs/README.md](docs/README.md) |
| 화면 조립 예시: 공간 탭 1-x ~ 5-x | 공간 요청과 제어 | ✅ `demo/screens/` · [docs/screens/space.md](docs/screens/space.md) |
| Storybook (이야기 83개, axe 접근성 검사) | — | ✅ `npm run storybook` |
| Code Connect 템플릿 7개 (`figma/*.figma.ts`) | Button 외 6개 | ⏸ 보류 (Professional 팀에서 CLI로 올릴 수 있어요) |
| 패키지 `@mysmax-lab/joi-design-system` 0.2.0 | — | ✅ GitHub 릴리스를 만들면 자동 배포 (`.github/workflows/publish.yml`) |

```
src/
  index.ts              모든 컴포넌트·아이콘을 여기서 내보내요
  tokens/tokens.css     CSS 변수 (Figma 변수에서 자동 생성 — 직접 고치지 마세요)
  icons/icons.tsx       아이콘 (자동 생성)
  components/<이름>/    <이름>.tsx · .module.css · index.ts · .stories.tsx
docs/components/        컴포넌트별 계약 문서 (docs/specs/*.py → docs/gen_contract.py로 생성)
tokens-src/             토큰 원본(Figma 내보내기)과 만드는 스크립트
scripts/                아이콘·이야기 생성, 계약 검사, 접근성 검사, Figma 동기화
figma/                  Code Connect 템플릿
demo/                   상태별 확인 페이지 + 화면 조립 예시
```

## 자주 쓰는 명령

| 명령 | 하는 일 |
|---|---|
| `npm run dev` | 확인 페이지 (`?screen=space&id=318` 공간 탭 화면) |
| `npm run storybook` | 컴포넌트 전시장 |
| `npm run check` | 타입 · oxlint · 계약 검사 · 접근성 검사 (PR마다 `.github/workflows/check.yml`) |
| `npm run build:lib` | 배포용 묶음 dist/ |
| `npm run release:patch` | 검사 통과 후 버전 올리기 (CHANGELOG.md에 적어 주세요) |
| `npm run sync:tokens` · `npm run sync:icons` | Figma 값·아이콘을 코드로 옮기기 (아이콘은 `FIGMA_TOKEN` 필요, 토큰 없이는 `--from` 길 — 아래 '아이콘 자동 갱신') |

## 아이콘 자동 갱신

Figma Components 페이지의 `Icon/*` · `Logo/*`를 고치면 코드(`src/icons/icons.tsx`)로 가져오는 길이 세 가지예요.

| 길 | 누가 | 필요한 것 |
|---|---|---|
| GitHub Actions **"아이콘 가져오기"** — 매주 월요일 10:17(한국 시간) 저절로, 또는 Actions 탭 → Run workflow | 자동 | 저장소 시크릿 `FIGMA_TOKEN` |
| `FIGMA_TOKEN=… npm run sync:icons` | 개발자 | Figma 개인 액세스 토큰 |
| Claude가 Figma MCP로 `scripts/figma/export-icons.js` 실행 → `python3 scripts/sync-icons.py --from <결과 JSON>` | Claude | 토큰 없음 |

- 바뀐 아이콘이 있을 때만 `icons/sync` 브랜치에 올리고 PR을 열어요. 사람이 확인하고 합쳐요(main에 바로 넣지 않아요).
- 토큰 만들기: Figma → Settings → Security → Personal access tokens → 권한 **File content: Read only**(`file_content:read`) 하나. 라이브러리 게시는 필요 없어요.
- 토큰 넣기: GitHub 저장소 → Settings → Secrets and variables → Actions → New repository secret → 이름 `FIGMA_TOKEN`. (채팅·코드에 붙여 넣지 마세요)
- PR이 자동으로 안 열리면: Settings → Actions → General → "Allow GitHub Actions to create and approve pull requests"를 켜요. 꺼져 있어도 `icons/sync` 브랜치는 올라가요.
- 아이콘 색이 색 변수(#3B4A5E) 대신 black 같은 값으로 나오면 생성을 멈추고 어떤 아이콘인지 알려 줘요. Figma에서 색 변수를 다시 연결하면 돼요.

## 앱에서 설치해 쓰는 법 (개발자)

1. **처음 한 번: 읽기 열쇠 등록.** GitHub → Settings → Developer settings → Personal access tokens (classic)에서 `read:packages` 권한으로 토큰을 만들고, 내 컴퓨터의 `~/.npmrc`에 넣어요. (토큰은 저장소에 올리지 마세요)
   ```
   //npm.pkg.github.com/:_authToken=여기에_토큰
   ```
2. **앱 프로젝트에 창고 주소 한 줄.** 앱의 `.npmrc`에:
   ```
   @mysmax-lab:registry=https://npm.pkg.github.com
   ```
3. **설치.**
   ```bash
   npm install @mysmax-lab/joi-design-system
   ```
4. **앱의 가장 바깥(예: `main.tsx`)에서 글꼴·토큰·스타일을 한 번만 불러와요.**
   ```tsx
   import 'pretendard/dist/web/static/pretendard.css'; // npm i pretendard (이미 Pretendard를 쓰면 생략)
   import '@mysmax-lab/joi-design-system/tokens.css';
   import '@mysmax-lab/joi-design-system/style.css';
   ```
5. **화면에서 가져다 써요.**
   ```tsx
   import { Button, Select, SidePanel, IconClose } from '@mysmax-lab/joi-design-system';
   ```
6. **새 버전 받기:** `npm update @mysmax-lab/joi-design-system` (바뀐 내용은 CHANGELOG.md)

GitHub Actions 안에서 설치할 때는 `NODE_AUTH_TOKEN: ${{ secrets.GITHUB_TOKEN }}`을 쓰고, 이 패키지 설정(Package settings → Manage Actions access)에서 그 앱 저장소에 읽기 권한을 줘요.

## 새 버전 내보내는 법 (배포)

1. Figma를 먼저 고치고, 코드에 옮겨요 (`npm run sync:tokens` · `npm run sync:icons` · 컴포넌트 수정).
2. `CHANGELOG.md` 맨 위에 새 버전과 바뀐 내용을 적고, `package.json`의 `version`을 올려요.
   - 고치기만 함 → 0.2.0 → 0.2**1** · 기능 추가 → 0.**3**.0 · 예전 코드가 깨짐 → 1.0 전에는 가운데 숫자를 올리고 CHANGELOG에 크게 적어요.
   - 명령으로: `npm run release:patch` / `npm run release:minor` (검사 후 버전을 올려요)
3. GitHub 저장소 → **Releases → Draft a new release** → 태그를 `v` + 버전(예: `v0.2.1`)으로 만들고 **Publish release**.
4. 그러면 `.github/workflows/publish.yml`이 검사 → 빌드 → GitHub Packages 배포를 자동으로 해요. Actions 탭에서 초록 체크가 뜨면 끝이에요.
   - 태그와 `package.json` 버전이 다르면 배포를 멈춰요.

Vite, Next.js, Create React App 모두 `*.module.css`(CSS Module)를 따로 설정 없이 지원해요. React 19 이상에서 써요(peerDependencies).

## 컴포넌트별 사용법과 Figma 속성 대응

### Button
```tsx
<Button>회의 시작</Button>
<Button variant="secondary" iconEnd={<IconChevronRight />}>전체 일정</Button>
<Button loading>기기 켜는 중</Button>
```
| Figma | 코드 |
|---|---|
| Type (Primary/Secondary/Ghost) | `variant` `'primary'`(기본) · `'secondary'` · `'ghost'` |
| Danger | `danger` |
| Size | `size` `'sm'` 32 · `'md'` 36(기본) · `'lg'` 40 · `'xl'` 48 |
| State=Disabled / Loading | `disabled` / `loading` (Hover·Pressed·Focus는 CSS가 자동 처리) |
| Label | `children` |
| Icon start / Icon end | `iconStart` / `iconEnd` |

Figma의 `Type`을 코드에서 `variant`라고 부르는 이유: HTML 버튼에 이미 `type`(submit·button) 속성이 있어서 겹치지 않게 했어요. `type`을 안 주면 `"button"`이라 폼이 실수로 제출되지 않아요.

### IconButton
```tsx
<IconButton icon={<IconClose />} label="닫기" />
<IconButton icon={<IconBell />} label="알림" shape="round" variant="secondary" badge={2} />
```
| Figma | 코드 |
|---|---|
| Type (Ghost/Secondary/Primary) | `variant` `'ghost'`(기본) · `'secondary'` · `'primary'` |
| Shape | `shape` `'square'`(기본) · `'round'` |
| Size | `size` `'sm'` 32 · `'md'` 36(기본) · `'lg'` 40 · `'xl'` 48 (아이콘 16·20·20·24) |
| Icon | `icon` |
| Show badge + Count | `badge` (숫자. 0이거나 없으면 배지를 안 보여요) |
| 인스턴스 이름 (예: IconButton - 닫기) | `label` **필수** — 화면 낭독기가 읽는 이름이에요. 배지가 있으면 "알림, 2개"로 읽혀요 |

### Badge (상태 배지, 누를 수 없음)
```tsx
<Badge tone="success">사람 있음</Badge>
<Badge tone="neutral" dot={false}>비어 있음</Badge>
```
| Figma | 코드 |
|---|---|
| Tone | `tone` `'brand'`(진행 전·안내, 기본) · `'success'`(완료·연결됨) · `'warning'`(처리 중) · `'danger'`(확인 필요) · `'neutral'`(꺼짐·없음) |
| Size | `size` `'md'` 24(기본) · `'sm'` 20 |
| Show dot | `dot` (기본 `true`) |
| Label | `children` |

### CountBadge (숫자 배지)
```tsx
<CountBadge count={3} />
<CountBadge count={128} tone="danger" />   // 99+ 로 보여요
```
| Figma | 코드 |
|---|---|
| Tone | `tone` `'brand'`(기본) · `'neutral'` · `'danger'` |
| Size | `size` `'md'` 20(기본) · `'sm'` 18 |
| Count | `count` (`max`를 넘으면 "99+", 기본 max 99) |

### Switch
```tsx
const [on, setOn] = useState(true);
<Switch checked={on} onCheckedChange={setOn} aria-label="조명" />
```
| Figma | 코드 |
|---|---|
| Checked | `checked` + `onCheckedChange` (또는 `defaultChecked`만 주면 스스로 상태를 기억해요) |
| Size | `size` `'md'` 36×20(기본) · `'sm'` 28×16 |
| State=Disabled | `disabled` (Hover·Focus는 CSS가 자동 처리) |

바로 적용되는 설정에만 써요. 저장 버튼을 눌러야 반영되는 선택은 체크박스를 써요. 무엇을 켜고 끄는지 `aria-label` 또는 옆 문구의 `aria-labelledby`를 꼭 넣어요.

### Stepper
```tsx
<Stepper appearance="inline" label="설정 온도" value={temp} onValueChange={setTemp} min={18} max={30} formatValue={(v) => `${v}°C`} />
<Stepper label="반복 주기(주)" defaultValue={2} min={1} max={52} />
```
| Figma | 코드 |
|---|---|
| Style | `appearance` `'boxed'`(기본) · `'inline'`(기기 카드) |
| State=Disabled | `disabled` |
| Value | `value`·`defaultValue`(숫자) + `formatValue`(단위 붙이기) |
| (코드에만) | `min`·`max`·`step`, 끝에 닿으면 그쪽 버튼이 막혀요 |

값에 Tab으로 들어가 ↑↓ Home End로 바꿀 수 있어요. 자세한 건 [계약 문서](docs/components/Stepper.md).

### 아이콘
```tsx
<IconLightbulb />            // Figma 원본 크기
<IconLightbulb size={20} />  // 크기 지정
```
색은 글자색(`currentColor`)을 따라가요. 버튼·아이콘 버튼 안에 넣으면 크기와 색을 버튼이 맞춰 줘요.

## 확인한 것

- 모든 컴포넌트의 모든 상태를 Chrome에서 띄워 Figma와 나란히 비교했어요 (Button 42 + IconButton 33 + Badge 10 + CountBadge 6 + Switch 16 + Stepper 4).
- 크기·여백·모서리·색은 Figma와 같아요. 글자가 있는 Button만 글자 렌더링 차이로 폭이 1px 미만 달라요.
- Switch는 실제로 눌러 켜짐↔꺼짐이 바뀌는 것, IconButton 배지는 화면 낭독기 이름("알림, 2개")까지, Stepper는 키보드(↑↓ Home End)와 끝값에서 버튼이 막히는 것까지 확인했어요.

## 확인용 페이지 띄우기

```bash
npm install
npx vite        # 브라우저에서 모든 컴포넌트 상태를 볼 수 있어요
```

## 규칙

- 색·간격·크기를 숫자로 적지 말고 `tokens.css` 변수를 써요. 움직임 시간과 비활성 흐림만 Figma 변수가 없어 숫자로 남겼어요(docs/README.md 참고).
- `tokens.css`, `icons.tsx`는 손으로 고치지 않아요. Figma를 바꾼 뒤 다시 만들어요.

## 문서

- 완료 기준과 계약 문서 목록: [docs/README.md](docs/README.md)
- 컴포넌트 계약: [Button](docs/components/Button.md) · [IconButton](docs/components/IconButton.md) · [Badge](docs/components/Badge.md) · [CountBadge](docs/components/CountBadge.md) · [Switch](docs/components/Switch.md) · [Stepper](docs/components/Stepper.md)
