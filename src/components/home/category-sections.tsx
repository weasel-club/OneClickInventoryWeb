import Image from 'next/image'
import Link from 'next/link'
import { ASSET_CATEGORIES, assetCategoryKeys, type AssetStatus } from '@/lib/asset-categories'
import { getAssetsByCategory } from '@/lib/assets'
import styles from './category-sections.module.css'

const statusLabel: Record<AssetStatus, string> = {
  active: 'Active',
  deprecated: 'Deprecated',
  beta: 'Beta'
}

export async function HomeCategorySections() {
  const assetsByCategory = await getAssetsByCategory()

  return (
    <div className={styles.catalogRoot}>
      {assetCategoryKeys.map((categoryKey) => {
        const category = ASSET_CATEGORIES[categoryKey]
        const assets = assetsByCategory[categoryKey]

        return (
          <section key={categoryKey} className={styles.category}>
            <div className={styles.categoryHeader}>
              <h2 className={styles.categoryTitle}>{category.label}</h2>
              <p className={styles.categoryDescription}>{category.description}</p>
            </div>
            <ul className={styles.assetList}>
              {assets.map((asset) => (
                <li key={asset.slug} className={styles.assetCard}>
                  <Link href={asset.href} className={styles.thumbnailWrap}>
                    <Image
                      src={asset.thumbnail}
                      alt={`${asset.title} thumbnail`}
                      width={520}
                      height={300}
                      className={styles.thumbnail}
                    />
                    <span className={styles.status}>{statusLabel[asset.status]}</span>
                  </Link>

                  <div className={styles.cardBody}>
                    <Link href={asset.href} className={styles.assetName}>
                      {asset.title}
                    </Link>
                    <p className={styles.assetDescription}>{asset.description}</p>
                    <div className={styles.assetMeta}>
                      <span>업데이트: {asset.updatedAt}</span>
                      {asset.vrcSupport ? <span>VRC: {asset.vrcSupport}</span> : null}
                      {asset.unitySupport ? <span>Unity: {asset.unitySupport}</span> : null}
                    </div>
                    <p className={styles.tags}>#{asset.tags.join(' #')}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )
      })}
    </div>
  )
}
