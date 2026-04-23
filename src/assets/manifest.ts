export type AssetCategory = 'editorial' | 'commerce' | 'education' | 'system';

export type AssetRecord = {
  id: string;
  category: AssetCategory;
  source: string;
  role: string;
};

export const ASSET_MANIFEST: AssetRecord[] = [
  {
    id: 'format-png',
    category: 'commerce',
    source: 'label:PNG',
    role: 'format-tag',
  },
  {
    id: 'format-svg',
    category: 'commerce',
    source: 'label:SVG',
    role: 'format-tag',
  },
  {
    id: 'format-psd',
    category: 'commerce',
    source: 'label:PSD',
    role: 'format-tag',
  },
  {
    id: 'evidence-divider',
    category: 'editorial',
    source: 'shape:line',
    role: 'section-separator',
  },
];

export function getAssetById(id: string) {
  return ASSET_MANIFEST.find((asset) => asset.id === id) || null;
}
