// url=https://www.figma.com/design/ANI8mhqiZ2X47LAFzmAsVw/JOI-Office?node-id=993-1093
// source=src/components/PanelTodo/PanelTodo.tsx
// component=PanelTodo
import figma from 'figma'
const instance = figma.selectedInstance

const title = instance.getString('Title')
const due = instance.getString('Due')
const done = instance.getEnum('Done', { 'false': '', 'true': ' done' })

export default {
  example: figma.code`<PanelTodo title="${title}" due="${due}"${done} onToggle={toggle} onOpen={open} />`,
  imports: ['import { PanelTodo } from "@mysmax-lab/joi-design-system"'],
  id: 'panel-todo',
  metadata: { nestable: true },
}
