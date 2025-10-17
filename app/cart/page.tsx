'use client';

import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import Link from 'next/link';

export default function CartPage() {
  const router = useRouter();
  const { items, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCart();

  const handleCheckout = () => {
    if (items.length > 0) {
      router.push('/checkout');
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-8xl mb-6">🛒</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            カートは空です
          </h2>
          <p className="text-gray-600 mb-8">
            教材を追加して、お買い物を始めましょう
          </p>
          <Link
            href="/materials"
            className="inline-block bg-primary-600 text-white px-8 py-3 rounded-lg hover:bg-primary-700 transition-colors font-semibold"
          >
            教材を探す
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">ショッピングカート</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* カートアイテム */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              {/* ヘッダー */}
              <div className="bg-gray-50 px-6 py-4 border-b flex items-center justify-between">
                <span className="font-semibold text-gray-700">
                  {items.length}点の商品
                </span>
                <button
                  onClick={clearCart}
                  className="text-sm text-red-600 hover:text-red-700"
                >
                  カートを空にする
                </button>
              </div>

              {/* アイテムリスト */}
              <div className="divide-y">
                {items.map((item) => (
                  <div key={item.material.id} className="p-6">
                    <div className="flex gap-4">
                      {/* サムネイル */}
                      <div className="w-24 h-24 flex-shrink-0 bg-gradient-to-br from-primary-100 to-primary-200 rounded-lg flex items-center justify-center">
                        <span className="text-3xl">📚</span>
                      </div>

                      {/* 詳細 */}
                      <div className="flex-1">
                        <Link
                          href={`/materials/${item.material.id}`}
                          className="font-bold text-gray-800 hover:text-primary-600 mb-2 block"
                        >
                          {item.material.title}
                        </Link>
                        <p className="text-sm text-gray-600 mb-2">
                          {item.material.publisher}
                        </p>
                        <div className="flex items-center gap-4">
                          {/* 数量調整 */}
                          <div className="flex items-center border border-gray-300 rounded-lg">
                            <button
                              onClick={() =>
                                updateQuantity(item.material.id, item.quantity - 1)
                              }
                              className="px-3 py-1 hover:bg-gray-100 transition-colors"
                            >
                              -
                            </button>
                            <span className="px-4 py-1 border-x">{item.quantity}</span>
                            <button
                              onClick={() =>
                                updateQuantity(item.material.id, item.quantity + 1)
                              }
                              className="px-3 py-1 hover:bg-gray-100 transition-colors"
                              disabled={item.quantity >= item.material.stock}
                            >
                              +
                            </button>
                          </div>

                          {/* 削除ボタン */}
                          <button
                            onClick={() => removeFromCart(item.material.id)}
                            className="text-sm text-red-600 hover:text-red-700"
                          >
                            削除
                          </button>
                        </div>
                      </div>

                      {/* 価格 */}
                      <div className="text-right">
                        <div className="text-xl font-bold text-gray-800">
                          ¥{(item.material.price * item.quantity).toLocaleString()}
                        </div>
                        <div className="text-sm text-gray-600">
                          単価: ¥{item.material.price.toLocaleString()}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 買い物を続けるボタン */}
            <div className="mt-6">
              <Link
                href="/materials"
                className="text-primary-600 hover:text-primary-700 font-semibold inline-flex items-center"
              >
                <svg
                  className="w-5 h-5 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
                買い物を続ける
              </Link>
            </div>
          </div>

          {/* 注文サマリー */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-24">
              <h2 className="text-xl font-bold text-gray-800 mb-6">注文サマリー</h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-700">
                  <span>小計</span>
                  <span>¥{getTotalPrice().toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>送料</span>
                  <span>
                    {getTotalPrice() >= 5000 ? (
                      <span className="text-green-600 font-semibold">無料</span>
                    ) : (
                      '¥550'
                    )}
                  </span>
                </div>
                {getTotalPrice() < 5000 && (
                  <div className="text-sm text-gray-600 bg-yellow-50 p-3 rounded-lg">
                    あと¥{(5000 - getTotalPrice()).toLocaleString()}で送料無料
                  </div>
                )}
                <div className="border-t pt-4">
                  <div className="flex justify-between text-lg font-bold text-gray-800">
                    <span>合計</span>
                    <span>
                      ¥
                      {(
                        getTotalPrice() + (getTotalPrice() >= 5000 ? 0 : 550)
                      ).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full bg-accent-500 text-white py-3 rounded-lg hover:bg-accent-600 transition-colors font-semibold mb-4"
              >
                注文手続きへ進む
              </button>

              <div className="text-sm text-gray-600 space-y-2">
                <div className="flex items-start gap-2">
                  <svg
                    className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>安心・安全な決済</span>
                </div>
                <div className="flex items-start gap-2">
                  <svg
                    className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>3-5営業日でお届け</span>
                </div>
                <div className="flex items-start gap-2">
                  <svg
                    className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>返品・交換対応可能</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
