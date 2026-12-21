// url=https://www.figma.com/design/ANI8mhqiZ2X47LAFzmAsVw/JOI-Office?node-id=702-480
// source=src/components/CountBadge/CountBadge.tsx
// component=CountBadge
import figma from 'figma'
const instance = figma.selectedInstance

const count = instance.getString('Count')
const tone = instance.getEnum('Tone', { 'Brand': 'brand', 'Neutral': 'neutral', 'Danger': 'danger' })
const size = instance.getEnum('Size', { 'md': 'md', 'sm': 'sm' })

export default {
  example: figma.code`<CountBadge count={${count}}${tone !== 'brand' ? ` tone="${tone}"` : ''}${size !== 'md' ? ` size="${size}"` : ''} />`,
  imports: ['import { CountBadge } from "@mysmax-lab/joi-design-system"'],
  id: 'count-badge',
  metadata: { nestable: true },
}
