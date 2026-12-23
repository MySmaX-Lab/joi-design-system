FOCUS = ('포커스 표시', '2px 파란 링', '✅ 링 대비 5.75:1')
NT = 'WCAG 1.4.11 (테두리·점 같은 비문자 대비 3:1)'
SPECS = [
dict(
  name='Checkbox', figma='Checkbox', node='698:474',
  summary='저장을 눌러야 반영되는 선택, 여러 개 고르기에 쓰는 네모 칸이에요. 바로 적용되는 켜기·끄기는 Switch를 써요.',
  files='`src/components/Checkbox/`', needs='`tokens.css`, `icons`', used_in='설정 폼, 목록 여러 개 고르기, 동의 칸',
  props=[('label', 'ReactNode', '—', '옆 글자. 없으면 `aria-label` 필수'), ('indeterminate', 'boolean', 'false', '일부만 고른 상태(−)'),
         ('checked · defaultChecked · onChange · disabled', 'input 기본', '—', '브라우저 기본 체크박스 그대로')],
  mapping=[('Checked: false · true', '`checked`', '✅', '—'), ('Checked: indeterminate', '`indeterminate`', '❌', 'HTML에서 "일부 선택"은 checked와 별개 속성이라 따로 둬요.'),
           ('Label · Show label', '`label`', '✅', '없으면 숨긴 것과 같아요.'), ('State: Hover · Focus', 'CSS', '✅', '—'), ('State: Disabled', '`disabled`', '✅', '—')],
  rules=['저장 버튼이 있는 폼에서만 써요. 누르자마자 적용되면 Switch.', '묶음에는 `<fieldset><legend>`로 제목을 붙여요.'],
  checks=dict(grep=[('role="checkbox"를 직접 만든 곳', 'grep -rn "role=\\"checkbox\\"" src --include=*.tsx')], list=['label 또는 aria-label이 있는가']),
  examples='''<Checkbox label="회의실 예약 알림 받기" defaultChecked />
<Checkbox label="전체 고르기" checked={all} indeterminate={some && !all} onChange={toggleAll} />''',
  anti=[('`<div onClick>`로 네모 그리기', '키보드(Space)와 낭독기가 몰라요.', '`<Checkbox>`')],
  a11y=[('기본 요소', '`<input type="checkbox">` 그대로라 Space·낭독기가 동작해요.', '✅'), FOCUS,
        ('빈 칸 테두리', f'{NT}', '⚠️ control/border/default 2.43:1 — 질문 목록 참고'), ('글자 대비', '4.5:1 이상', '✅ 17.13')],
  issues=['체크 아이콘 14px, 비활성 40% 흐림은 숫자예요.']),

dict(
  name='Radio', figma='Radio', node='717:555',
  summary='여러 선택지 중 하나만 고르는 동그라미예요. 상자형은 RadioCard.',
  files='`src/components/Radio/`', needs='`tokens.css`', used_in='폼 안 짧은 선택지',
  props=[('label', 'ReactNode', '—', '옆 글자'), ('name · value · checked · onChange · disabled', 'input 기본', '—', '같은 name끼리 묶여요')],
  mapping=[('Checked', '`checked`', '✅', '—'), ('Label · Show label', '`label`', '✅', '—'), ('State', 'CSS · `disabled`', '✅', '—')],
  rules=['같은 묶음은 같은 `name`.', '묶음은 `<fieldset><legend>` 또는 `role="radiogroup"` + 이름.'],
  checks=dict(list=['같은 묶음이 같은 name인가', '묶음 이름이 있는가']),
  examples='''<fieldset><legend>알림 방법</legend>
  <Radio name="noti" value="app" label="앱" defaultChecked />
  <Radio name="noti" value="mail" label="메일" />
</fieldset>''',
  anti=[('name 없이 여러 개', '여러 개가 동시에 골라져요.', '같은 `name`')],
  a11y=[('키보드', '브라우저 기본 라디오라 ←→↑↓로 옮기며 고르고 Tab은 묶음 하나로 들어가요(WAI-ARIA APG 라디오 묶음과 같아요).', '✅'), FOCUS,
        ('빈 동그라미 테두리', NT, '⚠️ 2.43:1 — 질문 목록 참고'), ('고른 점', NT, '✅ 5.75')],
  issues=['고른 테두리 5px은 숫자예요.']),

dict(
  name='RadioCard', figma='RadioCard', node='717:622',
  summary='사유·기준처럼 선택지를 크게 보여 주는 상자형 라디오예요.',
  files='`src/components/RadioCard/`', needs='`tokens.css`', used_in='문제 알리기 사유, 연차 부여 기준',
  props=[('title', 'ReactNode', '**필수**', '굵은 제목'), ('description', 'ReactNode', '—', '주면 아래에 설명'),
         ('name · value · checked · onChange · disabled', 'input 기본', '—', '—')],
  mapping=[('Title · Description · Show description', '`title` · `description`', '✅', '—'), ('Checked · State', '`checked` · CSS · `disabled`', '✅', '—')],
  rules=['한 묶음 안 상자는 폭을 같게(부모가 grid/세로 쌓기).', '제목은 짧게, 설명은 한 줄.'],
  checks=dict(list=['같은 name인가', '묶음 이름이 있는가']),
  examples='''<div role="radiogroup" aria-label="문제 종류">
  <RadioCard name="kind" value="temp" title="온도" description="덥거나 추워요" />
  <RadioCard name="kind" value="light" title="조명" />
</div>''',
  anti=[('상자 전체에 onClick', '라디오와 상자가 따로 놀아요.', '`<RadioCard>` (label로 감싸 있어요)')],
  a11y=[('이름', '상자 전체가 `<label>`이라 제목·설명이 이름이 돼요.', '✅'), FOCUS,
        ('상자 테두리', NT, 'ℹ️ 1.31:1이지만 라디오 동그라미(2.43)·글자로 알아볼 수 있어요'), ('글자 대비', '4.5:1', '✅ 제목 17.13 · 설명 5.86')],
  issues=['Figma에서 이 칸은 테두리가 자리를 차지해서 코드도 여백+테두리로 46px을 맞췄어요.']),

dict(
  name='Input', figma='Input', node='707:730',
  summary='한 줄 입력 칸이에요. 글자·검색·날짜/시간 칸에 써요.',
  files='`src/components/Input/`', needs='`tokens.css`', used_in='거의 모든 폼, 검색, 날짜·시간 칸',
  props=[('size', "'sm' \\| 'md' \\| 'lg' \\| 'xl'", "'lg'", '32 · 36 · 40 · 48'), ('leadingIcon · trailingIcon', 'ReactNode', '—', '16px 아이콘'),
         ('invalid', 'boolean', 'false', '빨간 테두리 + aria-invalid'), ('fieldClassName', 'string', '—', '바깥 칸에 붙일 클래스'),
         ('나머지', 'input 기본', '—', 'value · placeholder · type …')],
  mapping=[('Size', '`size`', '✅', 'HTML `size` 속성 대신 이 이름이에요.'), ('Text · Value', '`placeholder` · 입력값', '✅', '—'),
           ('Leading/Trailing icon (+ swap)', '`leadingIcon` · `trailingIcon`', '✅', '—'), ('State: Error', '`invalid`', '❌', '오류는 상태라서 이름을 바꿨어요.'), ('State: Disabled', '`disabled`', '✅', '—')],
  rules=['칸 위에 보이는 `<label>`을 붙이고 `htmlFor`로 연결해요.', '오류 문구는 `aria-describedby`로 칸에 이어요.', '폼 안 크기는 lg가 기본, 표 안은 sm.'],
  checks=dict(grep=[('raw <input> 쓰는 곳', 'grep -rn "<input" src/screens --include=*.tsx')], list=['label이 있는가', 'invalid일 때 오류 문구가 이어졌는가']),
  examples='''<label htmlFor="title">제목</label>
<Input id="title" placeholder="입력해 주세요" invalid={!!err} aria-describedby="title-err" />
<Input size="sm" leadingIcon={<IconSearch />} placeholder="검색" aria-label="검색" />''',
  anti=[('placeholder만 있고 label 없음', '입력하면 안내가 사라지고 낭독기 이름도 약해요.', '보이는 `<label>`')],
  a11y=[('이름', '`<label>` 또는 aria-label', '✅ (쓰는 곳에서)'), ('입력 중 표시', '파란 테두리', '✅ 5.75'),
        ('기본 테두리', NT, '⚠️ border/neutral/primary 1.31:1 — 질문 목록 참고'), ('안내 글자', '4.5:1', '✅ placeholder 4.64')],
  issues=['드롭다운처럼 누르는 칸(오른쪽 화살표)은 아직 별도 컴포넌트가 없어요. 지금은 `trailingIcon`으로 모양만 맞춰요.']),

dict(
  name='Textarea', figma='Textarea', node='707:751',
  summary='메모·사유처럼 긴 글을 쓰는 여러 줄 칸이에요. 기본 높이 88.',
  files='`src/components/Textarea/`', needs='`tokens.css`', used_in='문제 알리기 내용, 결과 메모, 일정 메모',
  props=[('invalid', 'boolean', 'false', '빨간 테두리'), ('나머지', 'textarea 기본', '—', 'rows · value …')],
  mapping=[('Text · Value', '`placeholder` · 입력값', '✅', '—'), ('State: Error', '`invalid`', '❌', 'Input과 같은 이름'), ('State: Disabled', '`disabled`', '✅', '—')],
  rules=['세로로만 늘릴 수 있어요(resize: vertical).', '글자 수 제한이 있으면 아래에 남은 글자 수를 보여 줘요.'],
  checks=dict(list=['label이 있는가']),
  examples='''<Textarea id="memo" placeholder="내용을 입력해 주세요" />''',
  anti=[('`<div contentEditable>`', '폼 값·낭독기 처리가 없어요.', '`<Textarea>`')],
  a11y=[('기본 테두리', NT, '⚠️ 1.31:1 — Input과 같은 질문'), ('안내 글자', '4.5:1', '✅ 4.64')],
  issues=['기본 높이 88px은 숫자예요.']),

dict(
  name='Tabs', figma='TabList + Tab', node='712:627 · 712:541',
  summary='Underline은 카드 안 내용을 바꾸는 밑줄 탭, Pill은 관리자 메뉴처럼 화면 구역을 바꾸는 탭이에요.',
  files='`src/components/Tabs/`', needs='`tokens.css`, `CountBadge`', used_in='관리자 탭, 요청 목록, 일정 보기',
  props=[('items', 'TabItem[]', '**필수**', '`{ key, label, count?, disabled? }`'), ('value · onChange', 'string · (key) => void', '**필수**', '고른 탭'),
         ('variant', "'underline' \\| 'pill'", "'underline'", '—'), ('idBase', 'string', '자동', '탭·패널 id 앞부분'), ('aria-label', 'string', '—', '탭 묶음 이름')],
  mapping=[('TabList Type · Tab Type', '`variant`', '✅', '—'), ('TabList Items (2·3·4) + Tab 1~4', '`items` 배열', '❌', '개수 제한 없이 배열로 받아요.'),
           ('Tab Selected', '`value`', '❌', '묶음이 고른 탭 하나를 기억해요.'), ('Tab Label · Show count · Count', '`items[].label` · `count`', '✅', '—'), ('Tab State', 'CSS · `items[].disabled`', '✅', '—')],
  rules=['탭 내용은 `tabPanelProps(idBase, key)`로 연결해요.', '페이지 이동(주소가 바뀜)에는 쓰지 않아요. 그건 NavItem.'],
  checks=dict(grep=[('role="tab" 직접 쓰는 곳', 'grep -rn "role=\\"tab\\"" src/screens --include=*.tsx')], list=['tabpanel이 연결됐는가', '묶음 이름이 있는가']),
  examples='''<Tabs idBase="admin" aria-label="관리자 메뉴" variant="pill" items={menus} value={tab} onChange={setTab} />
<section {...tabPanelProps('admin', tab)}>…</section>''',
  anti=[('버튼 여러 개를 나란히', '낭독기가 탭 묶음인 줄 몰라요.', '`<Tabs>`')],
  a11y=[('키보드', 'WAI-ARIA APG 탭(자동 활성화): Tab은 고른 탭으로만 들어오고 ←→ · Home · End로 옮기면 바로 바뀌어요.', '✅ 시험함'),
        ('역할', 'tablist · tab · aria-selected · aria-controls', '✅'), FOCUS,
        ('안 고른 밑줄 탭 글자', '4.5:1 (16px 굵게는 큰 글자가 아님)', '❌ muted 3.77 — 캡션 아님(14px 이상·머리 글자): tertiary로 바꿀 것'), ('고른 탭', '4.5:1', '✅ brand 5.75 · Pill 5.11')],
  issues=['밑줄 탭 높이 42px은 숫자예요.', 'Figma에서 고른 Pill 탭만 테두리만큼 2px 넓어져요. 코드는 탭이 움직이지 않게 모든 탭에 같은 테두리 자리를 둬서 Pill 4개 묶음이 5px 넓어요 — 질문 목록 참고.']),

dict(
  name='SegmentedControl', figma='SegmentedControl + Segment', node='712:713 · 712:664',
  summary='일·주·월처럼 보기 방식을 하나 고르는 칸이에요.',
  files='`src/components/SegmentedControl/`', needs='`tokens.css`', used_in='일정 보기 전환, 기간 고르기',
  props=[('options', 'SegmentOption[]', '**필수**', '`{ value, label, disabled? }`'), ('value · onChange', 'string', '**필수**', '—'),
         ('size', "'md' \\| 'lg'", "'md'", '40 · 48'), ('fill', 'boolean', 'false', '부모 폭 채우기'), ('aria-label', 'string', '—', '묶음 이름')],
  mapping=[('Size', '`size`', '✅', '—'), ('Width: Hug · Fill', '`fill`', '❌', 'Hug가 기본이라 켜기만 해요.'), ('Items · Segment Label · Selected', '`options` · `value`', '❌', '배열로 받아요.')],
  rules=['보기 전환처럼 바로 바뀌는 곳에 써요. 저장이 필요한 선택은 Radio.'],
  checks=dict(list=['묶음 이름이 있는가']),
  examples='''<SegmentedControl aria-label="보기" options={[{ value: 'day', label: '일' }, { value: 'week', label: '주' }]} value={view} onChange={setView} />''',
  anti=[('버튼 여러 개 + 색만 바꾸기', '고른 상태를 낭독기가 몰라요.', '`<SegmentedControl>`')],
  a11y=[('키보드', '안쪽이 같은 이름의 라디오라 ←→로 옮기며 고르고 Tab은 한 번에 들어가요.', '✅ 시험함'), FOCUS,
        ('글자 대비', '4.5:1', '✅ 안 고른 5.30 · 고른 17.13')],
  issues=[]),

dict(
  name='FilterChip', figma='FilterChip', node='700:447',
  summary='목록 위에서 전체·대기·승인처럼 보기를 거르는 칩이에요.',
  files='`src/components/FilterChip/`', needs='`tokens.css`', used_in='요청 목록, 연차 관리, 멤버 목록',
  props=[('children', 'ReactNode', '**필수**', '이름'), ('selected', 'boolean', 'false', 'aria-pressed'), ('count', 'number', '—', '옆 숫자')],
  mapping=[('Label · Show count · Count', '`children` · `count`', '✅', '—'), ('Selected', '`selected`', '✅', '—'), ('State', 'CSS · `disabled`', '✅', '—')],
  rules=['하나만 고르는 묶음이면 `role="group"` + 이름으로 감싸요.', '여러 개 고르기도 같은 컴포넌트.'],
  checks=dict(list=['묶음 이름이 있는가']),
  examples='''<div role="group" aria-label="상태">
  <FilterChip selected={f === 'all'} count={12} onClick={() => setF('all')}>전체</FilterChip>
</div>''',
  anti=[('`<span onClick>` 칩', '키보드로 못 눌러요.', '`<FilterChip>`')],
  a11y=[('상태', '`aria-pressed`', '✅'), FOCUS, ('이름 글자', '4.5:1', '✅ 9.02 · 고른 5.11'), ('숫자 글자', '4.5:1', '✅ muted 3.77 — 캡션 완화 규칙(12px 보조 글자, 2026-12-22)')],
  issues=['비활성 40% 흐림은 숫자예요.', '글자 폭 반올림 차이로 Figma보다 1~2px 좁아요(글자 상자 폭을 Figma가 올림해요).']),

dict(
  name='InputChip', figma='InputChip', node='700:541',
  summary='참석자·태그처럼 넣은 값을 보여 주는 둥근 칩이에요. Add 톤은 “+ 추가” 버튼.',
  files='`src/components/InputChip/`', needs='`tokens.css`, `icons`', used_in='일정 참석자, 공간 담당자, 태그',
  props=[('children', 'ReactNode', '**필수**', '이름'), ('tone', "'brand' \\| 'neutral' \\| 'add'", "'brand'", '—'), ('detail', 'ReactNode', '—', '연락처 같은 덧붙임'),
         ('onRemove', '() => void', '—', '주면 × 버튼'), ('removeLabel', 'string', "'{이름} 빼기'", '× 버튼 이름'), ('disabled', 'boolean', 'false', '—')],
  mapping=[('Tone', '`tone`', '✅', '—'), ('Removable', '`onRemove`', '❌', '지우는 동작이 있으면 버튼이 생겨요.'), ('Label · Detail · Show detail', '`children` · `detail`', '✅', '—')],
  rules=['× 버튼 이름에 누구를 빼는지 넣어요.', '외부 참석자는 neutral.'],
  checks=dict(list=['× 버튼 이름이 대상마다 다른가']),
  examples='''<InputChip onRemove={() => remove(p.id)}>{p.name}</InputChip>
<InputChip tone="add" onClick={openPicker}>참석자 추가</InputChip>''',
  anti=[('× 아이콘만 있고 이름 없는 버튼', '낭독기가 "버튼"만 읽어요.', '`onRemove` (이름 자동)')],
  a11y=[('× 버튼', '`aria-label`', '✅'), ('× 아이콘', NT, '✅ muted 3.77 (아이콘은 3:1 기준)'), ('글자', '4.5:1', '✅ brand 5.11 · neutral 16.37')],
  issues=['× 버튼 위에 올렸을 때 옅은 바탕은 Figma에 변수가 없어 숫자(검정 6%)예요.']),

dict(
  name='DayToggle', figma='DayToggle', node='717:659',
  summary='요일을 여러 개 고르는 칸 묶음이에요. Square는 폼 폭을 7칸으로, Round는 작게.',
  files='`src/components/DayToggle/`', needs='`tokens.css`', used_in='출근 요일, 반복 일정',
  props=[('value · onChange', 'string[]', '**필수**', '고른 요일'), ('days', 'string[]', '월~일', '—'), ('shape', "'square' \\| 'round'", "'square'", '40 · 34'), ('disabled', 'boolean', 'false', '—')],
  mapping=[('Selected', '`value`', '❌', '묶음이 배열로 기억해요.'), ('Label', '`days`', '❌', '—'), ('Shape', '`shape`', '✅', '—')],
  rules=['묶음 이름(예: 출근 요일)을 `aria-label`로.'],
  checks=dict(list=['묶음 이름이 있는가']),
  examples='''<DayToggle aria-label="출근 요일" value={days} onChange={setDays} />''',
  anti=[('체크박스 7개 + 숨김', '모양과 동작이 따로 놀아요.', '`<DayToggle>`')],
  a11y=[('상태', '`aria-pressed` 버튼 묶음(role="group")', '✅'), FOCUS, ('글자', '4.5:1', '✅ 5.86 · 고른 5.11')],
  issues=['Round 34px은 숫자예요.']),

dict(
  name='InlineSelect', figma='InlineSelect + 펼친 목록(Row/MenuOption 줄)', node='726:597 · 748:5876',
  summary='테두리 없는 글자형 선택 칸(장소 선택 ⌄, 반복 안 함 ⌄)이에요. 누르면 JOI 모양 목록(MenuOption 줄)이 펼쳐져요.',
  files='`src/components/InlineSelect/`', needs='`MenuOption`, `utils/useSelectOnly`, `icons`', used_in='새 일정 반복(3-1)·장소(6-2)·알림',
  props=[('options · groups', '{ value, label, detail?, meta?, metaTone?, disabled? }[] · 그 배열의 배열', '둘 중 하나', 'groups는 묶음 사이에 구분선'),
         ('value · onChange', "string · (value) => void", '**필수**', "'' 이면 Empty"), ('placeholder', 'string', "'선택'", '고르기 전 글자'),
         ('aria-label · labelledBy', 'string', '—', '이름 (둘 중 하나 필수)'), ('listWidth', 'number', '내용 · 최소 220', '펼친 목록 너비'), ('disabled', 'boolean', 'false', '—')],
  mapping=[('Value: Empty · Filled', '`value`', '❌', '값으로 자동 판단'), ('Text', '`placeholder`/고른 글자', '✅', '—'), ('State', 'CSS · `disabled`', '✅', '—'),
           ('목록 줄 Row/MenuOption (Name · Detail · Meta)', '`options[].label` · `detail` · `meta`', '✅', '예약 불가처럼 막힌 줄은 `disabled`, 고른 줄은 연한 파랑 + ✓(meta가 없을 때).'),
           ('목록 안 구분선 (외부 장소 위)', '`groups` 묶음 사이', '❌', '선만 따로 넣지 않고 묶음으로 나눠요.')],
  rules=['테두리가 필요한 선택 칸은 Select를 써요.', '막힌 옵션도 목록에 보여 주되 `disabled`로 — 키보드 이동에서 건너뛰어요.'],
  checks=dict(list=['aria-label 또는 labelledBy가 있는가', '막힌 옵션이 키보드로 골라지지 않는가']),
  examples='''<InlineSelect aria-label="장소" placeholder="장소 선택" listWidth={384}
  groups={[[{ value: '316', label: '316호 사무실', meta: '예약 가능' }, { value: '108', label: '108호 회의실', meta: '예약 불가', disabled: true }],
           [{ value: 'out', label: '외부 장소', meta: '주소 입력', metaTone: 'neutral' }]]}
  value={place} onChange={setPlace} />''',
  anti=[('글자 + onClick으로 메뉴 열기', '키보드·낭독기 처리를 다시 만들어야 해요.', '`<InlineSelect>`'), ('`onChange={(e) => …e.target.value}`', '0.2부터 값을 바로 넘겨요.', '`onChange={setValue}`')],
  a11y=[('패턴', 'WAI-ARIA APG Select-Only Combobox (Select와 같은 키보드)', '✅ 시험함'), FOCUS, ('글자', '4.5:1', '✅ brand 5.75 · 고른 17.13'), ('화살표', NT, '✅ 3.77')],
  issues=['Figma 3-1 반복 목록의 안 고른 줄은 38px · 보통 굵기인데, 코드는 MenuOption 한 모양(44px · 굵게)으로 그려요.']),

dict(
  name='TitleInput', figma='TitleInput', node='726:610',
  summary='창 맨 위 큰 제목 칸이에요. 밑줄만 있고 입력 중엔 파란 밑줄(2).',
  files='`src/components/TitleInput/`', needs='`tokens.css`', used_in='일정 만들기, 업무 만들기 창',
  props=[('invalid', 'boolean', 'false', '빨간 밑줄'), ('trailing', 'ReactNode', '—', '오른쪽 48 자리(색 고르기)')],
  mapping=[('Text · Value', '`placeholder` · 입력값', '✅', '—'), ('State: Focus · Error', 'CSS · `invalid`', '✅', '—')],
  rules=['창마다 하나만.'],
  checks=dict(list=['aria-label이 있는가']),
  examples='''<TitleInput aria-label="일정 제목" placeholder="일정 제목" trailing={<ColorButton />} />''',
  anti=[],
  a11y=[('이름', '보이는 label이 없으니 aria-label 필수', '✅ (쓰는 곳에서)'), ('밑줄', NT, '⚠️ 1.31:1 — Input과 같은 질문'), ('안내 글자', '4.5:1', '✅ 4.64')],
  issues=['높이 50px, 오른쪽 48px은 숫자예요.']),

dict(
  name='GhostInput', figma='GhostInput', node='726:625',
  summary='테두리 없는 한 줄 입력 칸이에요. 줄·카드가 칸 역할을 할 때.',
  files='`src/components/GhostInput/`', needs='`tokens.css`', used_in='메모 줄, JOI에게 일정 말하기 줄',
  props=[('input 기본', '—', '—', 'placeholder · value …')],
  mapping=[('Text · Value', '`placeholder` · 입력값', '✅', '—'), ('State: Focus', '파란 커서(caret-color)', '✅', '—'), ('State: Disabled', '`disabled`', '✅', '—')],
  rules=['감싼 줄·카드가 칸 경계를 보여 줘야 해요.'],
  checks=dict(list=['aria-label이 있는가', '감싼 줄·카드에 경계가 보이는가']),
  examples='''<GhostInput aria-label="JOI에게 말하기" placeholder="예: 내일 3시 회의 잡아 줘" />''',
  anti=[('빈 배경 위에 단독으로', '칸인지 알 수 없어요.', 'Input')],
  a11y=[('입력 중 표시', '파란 커서만 보여요', 'ℹ️ 감싼 카드에 포커스 링(:focus-within)을 주면 더 좋아요'), ('안내 글자', '4.5:1', '✅ 4.64')],
  issues=[]),
]
