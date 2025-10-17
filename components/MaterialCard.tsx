'use client';

import Link from 'next/link';
import { Material } from '@/types';
import { useCart } from '@/context/CartContext';
import { useFavorites } from '@/context/FavoritesContext';

interface MaterialCardProps {
  material: Material;
}

const institutionTypeLabels: Record<string, string> = {
  elementary: '小学校',
  'junior-high': '中学校',
  high: '高校',
};

const subjectLabels: Record<string, string> = {
  japanese: '国語',
  math: '算数/数学',
  science: '理科',
  'social-studies': '社会',
  english: '英語',
  music: '音楽',
  art: '美術',
  'physical-education': '体育',
  'home-economics': '家庭科',
  'moral-education': '道徳',
};

const materialTypeLabels: Record<string, string> = {
  digital: 'デジタル',
  physical: '物理教材',
};

export default function MaterialCard({ material }: MaterialCardProps) {
  const { addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(material);
  };

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleFavorite(material);
  };

  return (
    <Link href={`/materials/${material.id}`}>
      <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow overflow-hidden group cursor-pointer h-full flex flex-col">
        {/* 画像エリア */}
        <div className="relative h-48 bg-gradient-to-br from-primary-100 to-primary-200 overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-6xl opacity-20">📚</div>
          </div>

          {/* バッジ */}
          <div className="absolute top-2 left-2 flex flex-col gap-2">
            {material.isNew && (
              <span className="bg-accent-500 text-white text-xs font-bold px-2 py-1 rounded">
                NEW
              </span>
            )}
            {material.isPopular && (
              <span className="bg-primary-600 text-white text-xs font-bold px-2 py-1 rounded">
                人気
              </span>
            )}
          </div>

          {/* お気に入りボタン */}
          <button
            onClick={handleToggleFavorite}
            className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md hover:scale-110 transition-transform"
          >
            <svg
              className={`w-5 h-5 ${
                isFavorite(material.id)
                  ? 'fill-red-500 text-red-500'
                  : 'fill-none text-gray-400'
              }`}
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
          </button>

          {/* 教材タイプバッジ */}
          <div className="absolute bottom-2 right-2">
            <span className="bg-white bg-opacity-90 text-gray-700 text-xs px-2 py-1 rounded">
              {materialTypeLabels[material.materialType]}
            </span>
          </div>
        </div>

        {/* コンテンツエリア */}
        <div className="p-4 flex-1 flex flex-col">
          {/* タイトル */}
          <h3 className="font-bold text-gray-800 mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors">
            {material.title}
          </h3>

          {/* メタ情報 */}
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="text-xs bg-primary-100 text-primary-700 px-2 py-1 rounded">
              {institutionTypeLabels[material.institutionType]}
            </span>
            <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
              {subjectLabels[material.subject]}
            </span>
          </div>

          {/* 説明 */}
          <p className="text-sm text-gray-600 mb-4 line-clamp-2 flex-1">
            {material.description}
          </p>

          {/* 評価とレビュー */}
          {material.rating && (
            <div className="flex items-center gap-2 mb-3">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(material.rating!)
                        ? 'text-yellow-400 fill-current'
                        : 'text-gray-300 fill-current'
                    }`}
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-xs text-gray-500">
                {material.rating} ({material.reviewCount}件)
              </span>
            </div>
          )}

          {/* 価格とアクション */}
          <div className="flex items-center justify-between pt-3 border-t">
            <div>
              <span className="text-2xl font-bold text-primary-600">
                ¥{material.price.toLocaleString()}
              </span>
            </div>
            <button
              onClick={handleAddToCart}
              className="bg-accent-500 text-white px-4 py-2 rounded-lg hover:bg-accent-600 transition-colors text-sm font-semibold"
            >
              カートへ
            </button>
          </div>

          {/* 在庫情報 */}
          <div className="mt-2">
            {material.stock > 0 ? (
              <span className="text-xs text-green-600">在庫あり</span>
            ) : (
              <span className="text-xs text-red-600">在庫切れ</span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
