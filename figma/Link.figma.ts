// url=https://www.figma.com/design/ANI8mhqiZ2X47LAFzmAsVw/JOI-Office?node-id=1000-1118
// source=src/components/Link/Link.tsx
// component=Link
import figma from 'figma'
const instance = figma.selectedInstance

const label = instance.getString('Label')
const tone = instance.getEnum('Tone', { 'Neutral': '', 'Brand': ' tone="brand"' })
const hasStart = instance.getBoolean('Icon start')
const hasEnd = instance.getBoolean('Icon end')
const start = hasStart ? instance.getInstanceSwap('Icon start swap') : null
const end = hasEnd ? instance.getInstanceSwap('Icon end swap') : null
let startCode
if (start && start.type === 'INSTANCE') startCode = start.executeTemplate().example
let endCode
if (end && end.type === 'INSTANCE') endCode = end.executeTemplate().example

export default {
  example: figma.code`<Link${tone}${startCode ? figma.code` iconStart={${startCode}}` : ''}${endCode ? figma.code` iconEnd={${endCode}}` : ''} onClick={goBack}>${label}</Link>`,
  imports: ['import { Link } from "@mysmax-lab/joi-design-system"'],
  id: 'link',
  metadata: { nestable: true },
}
