import matter from 'gray-matter'
import { promises as fs } from 'node:fs'
import path from 'node:path'
import { ASSET_CATEGORIES, type AssetCategoryKey } from './asset-categories'
import { assetFrontmatterSchema, type AssetFrontmatter } from './asset-schema'

export type AssetSummary = AssetFrontmatter & {
  slug: string
  href: string
}

const assetsRootDir = path.join(process.cwd(), 'content', 'assets')

async function walkMdxFiles(dir: string): Promise<string[]> {
  const entries = await fs.readdir(dir, { withFileTypes: true })
  const files = await Promise.all(
    entries
      .filter((entry) => !entry.name.startsWith('_'))
      .map(async (entry) => {
        const fullPath = path.join(dir, entry.name)
        if (entry.isDirectory()) {
          return walkMdxFiles(fullPath)
        }
        if (entry.isFile() && entry.name.endsWith('.mdx')) {
          return [fullPath]
        }
        return []
      })
  )

  return files.flat()
}

function toSlug(filePath: string): string {
  return path.basename(filePath, '.mdx')
}

function getSummaryTarget(filePath: string): { slug: string } | null {
  const relativePath = path.relative(assetsRootDir, filePath)
  const segments = relativePath.split(path.sep)

  // Skip root/category index pages
  if (
    (segments.length === 1 && segments[0] === 'index.mdx') ||
    (segments.length === 2 && segments[1] === 'index.mdx')
  ) {
    return null
  }

  // Single-file asset: assets/<category>/<asset>.mdx
  if (segments.length === 2 && segments[1] !== 'index.mdx') {
    return { slug: toSlug(filePath) }
  }

  // Folder asset overview: assets/<category>/<asset>/index.mdx
  if (segments.length === 3 && segments[2] === 'index.mdx') {
    return { slug: segments[1] }
  }

  // Nested detail pages are not summary sources
  return null
}

function parseCategory(filePath: string): AssetCategoryKey {
  const relativePath = path.relative(assetsRootDir, filePath)
  const [category] = relativePath.split(path.sep)
  if (!(category in ASSET_CATEGORIES)) {
    throw new Error(`Unknown category folder: ${relativePath}`)
  }
  return category as AssetCategoryKey
}

function byDateDescending(a: string, b: string): number {
  return new Date(b).getTime() - new Date(a).getTime()
}

export async function getAllAssetSummaries(): Promise<AssetSummary[]> {
  const files = await walkMdxFiles(assetsRootDir)
  const summaries: AssetSummary[] = []

  for (const filePath of files) {
    const summaryTarget = getSummaryTarget(filePath)
    if (!summaryTarget) {
      continue
    }

    const raw = await fs.readFile(filePath, 'utf8')
    const frontmatter = matter(raw).data
    const parsedResult = assetFrontmatterSchema.safeParse(frontmatter)
    if (!parsedResult.success) {
      throw new Error(
        `Invalid asset frontmatter in ${filePath}: ${parsedResult.error.issues
          .map((issue) => `${issue.path.join('.')}: ${issue.message}`)
          .join('; ')}`
      )
    }
    const parsed = parsedResult.data
    const folderCategory = parseCategory(filePath)

    if (parsed.category !== folderCategory) {
      throw new Error(
        `Category mismatch in ${filePath}: frontmatter=${parsed.category}, folder=${folderCategory}`
      )
    }

    const slug = summaryTarget.slug
    summaries.push({
      ...parsed,
      slug,
      href: `/assets/${parsed.category}/${slug}`
    })
  }

  return summaries.sort((a, b) => {
    if (a.category !== b.category) {
      return ASSET_CATEGORIES[a.category].order - ASSET_CATEGORIES[b.category].order
    }
    return byDateDescending(a.updatedAt, b.updatedAt)
  })
}

export async function getAssetsByCategory(): Promise<Record<AssetCategoryKey, AssetSummary[]>> {
  const initial: Record<AssetCategoryKey, AssetSummary[]> = {
    'avatar-utility': [],
    'world-utility': [],
    'avatar-asset': [],
    'world-asset': []
  }

  const assets = await getAllAssetSummaries()
  for (const asset of assets) {
    initial[asset.category].push(asset)
  }

  return initial
}
