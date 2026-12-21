// url=https://www.figma.com/design/ANI8mhqiZ2X47LAFzmAsVw/JOI-Office?node-id=694-606
// source=src/components/IconButton/IconButton.tsx
// component=IconButton
import figma from 'figma'
const instance = figma.selectedInstance

const variant = instance.getEnum('Type', { 'Ghost': 'ghost', 'Secondary': 'secondary', 'Primary': 'primary' })
const shape = instance.getEnum('Shape', { 'Square': 'square', 'Round': 'round' })
const size = instance.getEnum('Size', { 'sm': 'sm', 'md': 'md', 'lg': 'lg', 'xl': 'xl' })
const disabled = instance.getEnum('State', { 'Default': false, 'Hover': false, 'Pressed': false, 'Focus': false, 'Disabled': true })
const showBadge = instance.getBoolean('Show badge')
const icon = instance.getInstanceSwap('Icon')
let iconCode
if (icon && icon.type === 'INSTANCE') iconCode = icon.executeTemplate().example

export default {
  // label은 낭독기 이름이라 Figma에 없어요. 쓰는 곳에서 꼭 바꿔 주세요
  example: figma.code`<IconButton icon={${iconCode}} label="이름"${variant !== 'ghost' ? ` variant="${variant}"` : ''}${shape !== 'square' ? ` shape="${shape}"` : ''}${size !== 'md' ? ` size="${size}"` : ''}${showBadge ? ' badge={1}' : ''}${disabled ? ' disabled' : ''} />`,
  imports: ['import { IconButton } from "@mysmax-lab/joi-design-system"'],
  id: 'icon-button',
  metadata: { nestable: true },
}
