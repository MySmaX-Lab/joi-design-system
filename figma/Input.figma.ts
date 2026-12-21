// url=https://www.figma.com/design/ANI8mhqiZ2X47LAFzmAsVw/JOI-Office?node-id=707-730
// source=src/components/Input/Input.tsx
// component=Input
import figma from 'figma'
const instance = figma.selectedInstance

const text = instance.getString('Text')
const filled = instance.getEnum('Value', { 'Empty': false, 'Filled': true })
const size = instance.getEnum('Size', { 'sm': 'sm', 'md': 'md', 'lg': 'lg', 'xl': 'xl' })
const state = instance.getEnum('State', { 'Default': '', 'Hover': '', 'Focus': '', 'Error': ' invalid', 'Disabled': ' disabled' })
const lead = instance.getBoolean('Leading icon') ? instance.getInstanceSwap('Leading icon swap') : null
const trail = instance.getBoolean('Trailing icon') ? instance.getInstanceSwap('Trailing icon swap') : null
let leadCode, trailCode
if (lead && lead.type === 'INSTANCE') leadCode = lead.executeTemplate().example
if (trail && trail.type === 'INSTANCE') trailCode = trail.executeTemplate().example

export default {
  example: figma.code`<Input aria-label="이름"${filled ? ` defaultValue="${text}"` : ` placeholder="${text}"`}${size !== 'lg' ? ` size="${size}"` : ''}${state}${leadCode ? figma.code` leadingIcon={${leadCode}}` : ''}${trailCode ? figma.code` trailingIcon={${trailCode}}` : ''} />`,
  imports: ['import { Input } from "@mysmax-lab/joi-design-system"'],
  id: 'input',
  metadata: { nestable: true },
}
