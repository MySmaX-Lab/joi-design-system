// url=https://www.figma.com/design/ANI8mhqiZ2X47LAFzmAsVw/JOI-Office?node-id=698-474
// source=src/components/Checkbox/Checkbox.tsx
// component=Checkbox
import figma from 'figma'
const instance = figma.selectedInstance

const label = instance.getString('Label')
const showLabel = instance.getBoolean('Show label')
const checked = instance.getEnum('Checked', { 'false': '', 'true': ' defaultChecked', 'indeterminate': ' indeterminate' })
const disabled = instance.getEnum('State', { 'Default': false, 'Hover': false, 'Focus': false, 'Disabled': true })

export default {
  example: figma.code`<Checkbox ${showLabel ? `label="${label}"` : `aria-label="${label}"`}${checked}${disabled ? ' disabled' : ''} />`,
  imports: ['import { Checkbox } from "@mysmax-lab/joi-design-system"'],
  id: 'checkbox',
  metadata: { nestable: true },
}
