// url=https://www.figma.com/design/ANI8mhqiZ2X47LAFzmAsVw/JOI-Office?node-id=696-1051
// source=src/components/Switch/Switch.tsx
// component=Switch
import figma from 'figma'
const instance = figma.selectedInstance

const checked = instance.getEnum('Checked', { 'true': true, 'false': false })
const size = instance.getEnum('Size', { 'md': 'md', 'sm': 'sm' })
const disabled = instance.getEnum('State', { 'Default': false, 'Hover': false, 'Focus': false, 'Disabled': true })

export default {
  example: figma.code`<Switch aria-label="이름"${checked ? ' defaultChecked' : ''}${size !== 'md' ? ` size="${size}"` : ''}${disabled ? ' disabled' : ''} />`,
  imports: ['import { Switch } from "@mysmax-lab/joi-design-system"'],
  id: 'switch',
  metadata: { nestable: true },
}
