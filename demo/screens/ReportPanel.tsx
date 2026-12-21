import { useId, useState } from 'react';
import { SidePanel, Select, Textarea, Button } from '../../src';
import type { SelectGroup } from '../../src';
import s from './ReportPanel.module.css';

/** 문제 알리기 패널 (Figma 5-1 ~ 5-4). 공간·유형을 고르면 '접수하기'가 켜져요. 열 때마다 새로 그려서 칸이 비워져요. */
export const REPORT_TYPES = ['청소', '비품 부족', '장비 고장', '기타'];

export interface ReportInput { space: string; spaceName: string; type: string; text: string }
export function ReportPanel({ open, onClose, onSubmit, spaces, initialSpace }: {
  open: boolean; onClose: () => void; onSubmit: (r: ReportInput) => void; spaces: SelectGroup[]; initialSpace: string;
}) {
  const ids = { space: useId(), type: useId(), text: useId() };
  const [space, setSpace] = useState<string | null>(initialSpace);
  const [type, setType] = useState<string | null>(null);
  const [text, setText] = useState('');
  const ready = !!space && !!type;
  const spaceName = spaces.flatMap((g) => g.options).find((o) => o.value === space)?.label ?? '';
  return (
    <SidePanel open={open} title="문제 알리기" onClose={onClose}
      footer={<>
        <Button variant="secondary" size="xl" className={s.cancel} onClick={onClose}>취소</Button>
        <Button size="xl" className={s.submit} disabled={!ready} onClick={() => ready && onSubmit({ space: space!, spaceName, type: type!, text: text.trim() })}>접수하기</Button>
      </>}>
      <div className={s.field}>
        <span id={ids.space} className={s.label}>공간</span>
        <Select labelledBy={ids.space} groups={spaces} value={space} onChange={setSpace} placeholder="공간을 선택해 주세요" />
      </div>
      <div className={s.field}>
        <span id={ids.type} className={s.label}>유형</span>
        <Select labelledBy={ids.type} options={REPORT_TYPES.map((t) => ({ value: t, label: t }))} value={type} onChange={setType} placeholder="유형을 선택해 주세요" />
      </div>
      <div className={s.field}>
        <label htmlFor={ids.text} className={s.label}>내용 (선택)</label>
        <Textarea id={ids.text} className={s.text} placeholder="예) 커피 원두가 떨어졌어요" value={text} onChange={(e) => setText(e.target.value)} maxLength={300} />
      </div>
    </SidePanel>
  );
}
