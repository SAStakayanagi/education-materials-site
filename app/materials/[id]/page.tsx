'use client';

import { useRouter } from 'next/navigation';
import { materials } from '@/data/materials';
import { useCart } from '@/context/CartContext';
import { useFavorites } from '@/context/FavoritesContext';
import MaterialCard from '@/components/MaterialCard';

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
  digital: 'デジタル教材',
  physical: '物理教材',
};

export default function MaterialDetailPage({ params }: { params: { id: string } }) {
  const { id } = params;
  const router = useRouter();
  const { addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();

  const material = materials.find((m) => m.id === id);

  if (!material) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">教材が見つかりません</h1>
        <button
          onClick={() => router.push('/materials')}
          className="text-primary-600 hover:text-primary-700"
        >
          教材一覧に戻る
        </button>
      </div>
    );
  }

  // 関連教材を取得
  const relatedMaterials = materials
    .filter(
      (m) =>
        m.id !== material.id &&
        (m.institutionType === material.institutionType || m.subject === material.subject)
    )
    .slice(0, 4);

  const handleAddToCart = () => {
    addToCart(material);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* パンくずリスト */}
        <nav className="mb-8 text-sm">
          <ol className="flex items-center space-x-2 text-gray-600">
            <li>
              <button onClick={() => router.push('/')} className="hover:text-primary-600">
                ホーム
              </button>
            </li>
            <li>/</li>
            <li>
              <button onClick={() => router.push('/materials')} className="hover:text-primary-600">
                教材一覧
              </button>
            </li>
            <li>/</li>
            <li className="text-gray-800 font-semibold">{material.title}</li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 左側 - 画像とアクション */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-24">
              {/* 画像 */}
              <div className="relative aspect-square bg-gradient-to-br from-primary-100 to-primary-200 rounded-lg mb-6 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-9xl opacity-20">📚</div>
                </div>

                {/* バッジ */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {material.isNew && (
                    <span className="bg-accent-500 text-white text-xs font-bold px-3 py-1 rounded">
                      NEW
                    </span>
                  )}
                  {material.isPopular && (
                    <span className="bg-primary-600 text-white text-xs font-bold px-3 py-1 rounded">
                      人気
                    </span>
                  )}
                </div>
              </div>

              {/* 価格 */}
              <div className="mb-6">
                <div className="text-3xl font-bold text-primary-600 mb-2">
                  ¥{material.price.toLocaleString()}
                </div>
                {material.stock > 0 ? (
                  <span className="text-sm text-green-600 font-semibold">在庫あり</span>
                ) : (
                  <span className="text-sm text-red-600 font-semibold">在庫切れ</span>
                )}
              </div>

              {/* アクションボタン */}
              <div className="space-y-3">
                <button
                  onClick={handleAddToCart}
                  disabled={material.stock === 0}
                  className="w-full bg-accent-500 text-white py-3 rounded-lg hover:bg-accent-600 transition-colors font-semibold disabled:bg-gray-300 disabled:cursor-not-allowed"
                >
                  カートに追加
                </button>
                <button
                  onClick={() => toggleFavorite(material)}
                  className={`w-full py-3 rounded-lg border-2 font-semibold transition-colors ${
                    isFavorite(material.id)
                      ? 'border-red-500 text-red-500 hover:bg-red-50'
                      : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {isFavorite(material.id) ? '♥ お気に入り済み' : '♡ お気に入りに追加'}
                </button>
              </div>
            </div>
          </div>

          {/* 右側 - 詳細情報 */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-md p-8">
              {/* タイトル */}
              <h1 className="text-3xl font-bold text-gray-800 mb-4">{material.title}</h1>

              {/* メタ情報 */}
              <div className="flex flex-wrap gap-3 mb-6">
                <span className="px-4 py-2 bg-primary-100 text-primary-700 rounded-lg font-semibold">
                  {institutionTypeLabels[material.institutionType]}
                </span>
                <span className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-semibold">
                  {subjectLabels[material.subject]}
                </span>
                <span className="px-4 py-2 bg-accent-100 text-accent-700 rounded-lg font-semibold">
                  {materialTypeLabels[material.materialType]}
                </span>
              </div>

              {/* 評価 */}
              {material.rating && (
                <div className="flex items-center gap-3 mb-6 pb-6 border-b">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`w-6 h-6 ${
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
                  <span className="text-lg font-semibold text-gray-800">{material.rating}</span>
                  <span className="text-gray-600">({material.reviewCount}件のレビュー)</span>
                </div>
              )}

              {/* 説明 */}
              <div className="mb-8">
                <h2 className="text-xl font-bold text-gray-800 mb-4">教材の説明</h2>
                <p className="text-gray-700 leading-relaxed">{material.description}</p>
              </div>

              {/* 詳細情報 */}
              <div className="mb-8">
                <h2 className="text-xl font-bold text-gray-800 mb-4">詳細情報</h2>
                <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <dt className="text-sm text-gray-600 mb-1">出版社</dt>
                    <dd className="font-semibold text-gray-800">{material.publisher}</dd>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <dt className="text-sm text-gray-600 mb-1">対象学年</dt>
                    <dd className="font-semibold text-gray-800">
                      {material.grade.join('・')}年生
                    </dd>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <dt className="text-sm text-gray-600 mb-1">教材タイプ</dt>
                    <dd className="font-semibold text-gray-800">
                      {materialTypeLabels[material.materialType]}
                    </dd>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <dt className="text-sm text-gray-600 mb-1">在庫状況</dt>
                    <dd className="font-semibold text-gray-800">
                      {material.stock > 0 ? `在庫あり (${material.stock}点)` : '在庫切れ'}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* 配送情報 */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <h3 className="font-bold text-blue-900 mb-2">配送について</h3>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• 通常配送: 3-5営業日</li>
                  <li>• 送料: 550円（5,000円以上のご注文で送料無料）</li>
                  <li>• デジタル教材の場合: 購入後すぐにダウンロード可能</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* 関連教材 */}
        {relatedMaterials.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-gray-800 mb-8">関連教材</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedMaterials.map((material) => (
                <MaterialCard key={material.id} material={material} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
