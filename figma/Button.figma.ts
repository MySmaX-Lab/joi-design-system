// url=https://www.figma.com/design/ANI8mhqiZ2X47LAFzmAsVw/JOI-Office?node-id=681-914
// source=src/components/Button/Button.tsx
// component=Button
import figma from 'figma'
const instance = figma.selectedInstance

const label = instance.getString('Label')
const variant = instance.getEnum('Type', { 'Primary': 'primary', 'Secondary': 'secondary', 'Ghost': 'ghost' })
const danger = instance.getEnum('Danger', { 'true': true, 'false': false })
const size = instance.getEnum('Size', { 'sm': 'sm', 'md': 'md', 'lg': 'lg', 'xl': 'xl' })
// State: Hover · Pressed · Focus는 CSS가 그려요. Disabled · Loading만 prop이에요
const state = instance.getEnum('State', { 'Default': '', 'Hover': '', 'Pressed': '', 'Focus': '', 'Disabled': 'disabled', 'Loading': 'loading' })
const startIcon = instance.getBoolean('Icon start') ? instance.getInstanceSwap('Icon start swap') : null
const endIcon = instance.getBoolean('Icon end') ? instance.getInstanceSwap('Icon end swap') : null
let startCode, endCode
if (startIcon && startIcon.type === 'INSTANCE') startCode = startIcon.executeTemplate().example
if (endIcon && endIcon.type === 'INSTANCE') endCode = endIcon.executeTemplate().example

export default {
  example: figma.code`<Button${variant !== 'primary' ? ` variant="${variant}"` : ''}${danger ? ' danger' : ''}${size !== 'md' ? ` size="${size}"` : ''}${state ? ` ${state}` : ''}${startCode ? figma.code` iconStart={${startCode}}` : ''}${endCode ? figma.code` iconEnd={${endCode}}` : ''}>${label}</Button>`,
  imports: ['import { Button } from "@mysmax-lab/joi-design-system"'],
  id: 'button',
  metadata: { nestable: true },
}
