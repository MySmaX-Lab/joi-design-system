// url=https://www.figma.com/design/ANI8mhqiZ2X47LAFzmAsVw/JOI-Office?node-id=988-1088
// source=src/components/CalendarTodo/CalendarTodo.tsx
// component=CalendarTodo
import figma from 'figma'
const instance = figma.selectedInstance

const title = instance.getString('Title')
const done = instance.getEnum('Done', { 'false': '', 'true': ' done' })

export default {
  example: figma.code`<CalendarTodo title="${title}"${done} onToggle={toggle} onOpen={open} />`,
  imports: ['import { CalendarTodo } from "@mysmax-lab/joi-design-system"'],
  id: 'calendar-todo',
  metadata: { nestable: true },
}
