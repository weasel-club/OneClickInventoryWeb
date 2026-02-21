export const assetCategoryKeys = [
  'avatar-utility',
  'world-utility',
  'avatar-asset',
  'world-asset'
] as const

export type AssetCategoryKey = (typeof assetCategoryKeys)[number]

export const ASSET_CATEGORIES: Record<
  AssetCategoryKey,
  {
    label: string
    description: string
    order: number
  }
> = {
  'avatar-utility': {
    label: '아바타 제작 유틸리티',
    description: '아바타 워크플로우를 자동화하고 반복 작업을 줄이는 도구',
    order: 1
  },
  'world-utility': {
    label: '월드 제작 유틸리티',
    description: '월드 제작과 인터랙션 구현 효율을 높이는 패키지',
    order: 2
  },
  'avatar-asset': {
    label: '아바타 에셋',
    description: '아바타에 직접 적용하는 의상/액세서리/프리셋',
    order: 3
  },
  'world-asset': {
    label: '월드 에셋',
    description: '월드 환경을 구성하는 프랍/셋드레싱 리소스',
    order: 4
  }
}

export const assetStatusKeys = ['active', 'deprecated', 'beta'] as const
export type AssetStatus = (typeof assetStatusKeys)[number]
