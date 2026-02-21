import { z } from 'zod'
import { assetCategoryKeys, assetStatusKeys } from './asset-categories'

const isoDateRegex = /^\d{4}-\d{2}-\d{2}$/

function toStringIfPrimitive(value: unknown): unknown {
  if (typeof value === 'number' || typeof value === 'boolean') {
    return String(value)
  }
  if (value instanceof Date) {
    return value.toISOString().slice(0, 10)
  }
  return value
}

export const assetFrontmatterSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  category: z.enum(assetCategoryKeys),
  boothUrl: z.string().url(),
  status: z.enum(assetStatusKeys),
  updatedAt: z.preprocess(toStringIfPrimitive, z.string().regex(isoDateRegex)),
  tags: z.array(z.string().min(1)).min(1),
  thumbnail: z.string().startsWith('/images/assets/'),
  vrcSupport: z.preprocess(toStringIfPrimitive, z.string()).optional(),
  unitySupport: z.preprocess(toStringIfPrimitive, z.string()).optional()
})

export type AssetFrontmatter = z.infer<typeof assetFrontmatterSchema>
