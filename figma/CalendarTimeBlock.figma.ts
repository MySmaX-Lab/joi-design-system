// url=https://www.figma.com/design/ANI8mhqiZ2X47LAFzmAsVw/JOI-Office?node-id=988-1095
// source=src/components/CalendarTimeBlock/CalendarTimeBlock.tsx
// component=CalendarTimeBlock
import figma from 'figma'
const instance = figma.selectedInstance

const title = instance.getString('Title')
const meta = instance.getString('Meta')
const layout = instance.getEnum('Layout', { 'Stack': '', 'Row': ' layout="row"' })

export default {
  example: figma.code`<CalendarTimeBlock title="${title}" meta="${meta}"${layout} onClick={open} />`,
  imports: ['import { CalendarTimeBlock } from "@mysmax-lab/joi-design-system"'],
  id: 'calendar-time-block',
  metadata: { nestable: true },
}
