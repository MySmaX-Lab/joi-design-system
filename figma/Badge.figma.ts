// url=https://www.figma.com/design/ANI8mhqiZ2X47LAFzmAsVw/JOI-Office?node-id=702-467
// source=src/components/Badge/Badge.tsx
// component=Badge
import figma from 'figma'
const instance = figma.selectedInstance

const label = instance.getString('Label')
const tone = instance.getEnum('Tone', { 'Brand': 'brand', 'Success': 'success', 'Warning': 'warning', 'Danger': 'danger', 'Neutral': 'neutral' })
const size = instance.getEnum('Size', { 'md': 'md', 'sm': 'sm' })
const dot = instance.getBoolean('Show dot')

export default {
  example: figma.code`<Badge tone="${tone}"${size !== 'md' ? ` size="${size}"` : ''}${dot ? '' : ' dot={false}'}>${label}</Badge>`,
  imports: ['import { Badge } from "@mysmax-lab/joi-design-system"'],
  id: 'badge',
  metadata: { nestable: true },
}
