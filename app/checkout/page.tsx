'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { ShippingAddress, PaymentMethod } from '@/types';
import { institutions } from '@/data/institutions';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, getTotalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const [step, setStep] = useState<'shipping' | 'payment' | 'confirm' | 'complete'>('shipping');
  const [shippingAddress, setShippingAddress] = useState<ShippingAddress>({
    institutionName: '',
    recipientName: user?.name || '',
    postalCode: '',
    prefecture: '',
    city: '',
    address: '',
    building: '',
    phone: '',
  });
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('invoice');

  // ログインチェック
  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-xl shadow-md p-8 text-center max-w-md">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            ログインが必要です
          </h2>
          <p className="text-gray-600 mb-6">
            注文を続けるには、ログインしてください
          </p>
          <button
            onClick={() => router.push('/login')}
            className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors font-semibold"
          >
            ログイン画面へ
          </button>
        </div>
      </div>
    );
  }

  // カートが空の場合
  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-xl shadow-md p-8 text-center max-w-md">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            カートは空です
          </h2>
          <p className="text-gray-600 mb-6">
            教材を追加してから注文手続きを行ってください
          </p>
          <button
            onClick={() => router.push('/materials')}
            className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors font-semibold"
          >
            教材を探す
          </button>
        </div>
      </div>
    );
  }

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('payment');
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('confirm');
  };

  const handleConfirmOrder = () => {
    // モック注文処理
    setStep('complete');
    // 注文完了後にカートをクリア
    setTimeout(() => {
      clearCart();
    }, 1000);
  };

  const totalPrice = getTotalPrice();
  const shippingFee = totalPrice >= 5000 ? 0 : 550;
  const finalTotal = totalPrice + shippingFee;

  // 注文完了画面
  if (step === 'complete') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-xl shadow-md p-12 text-center max-w-2xl">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg
              className="w-12 h-12 text-green-600"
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
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            ご注文ありがとうございます！
          </h1>
          <p className="text-gray-600 mb-8">
            注文番号: #{Math.random().toString(36).substr(2, 9).toUpperCase()}
          </p>
          <div className="bg-gray-50 rounded-lg p-6 mb-8 text-left">
            <h3 className="font-bold text-gray-800 mb-4">次のステップ</h3>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start gap-3">
                <svg className="w-6 h-6 text-primary-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>ご登録のメールアドレスに注文確認メールをお送りしました</span>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-6 h-6 text-primary-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span>請求書を郵送いたします（1週間以内）</span>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-6 h-6 text-primary-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                </svg>
                <span>商品は3-5営業日以内に発送いたします</span>
              </li>
            </ul>
          </div>
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => router.push('/')}
              className="bg-gray-200 text-gray-800 px-6 py-3 rounded-lg hover:bg-gray-300 transition-colors font-semibold"
            >
              トップページへ
            </button>
            <button
              onClick={() => router.push('/materials')}
              className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors font-semibold"
            >
              教材を探す
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">注文手続き</h1>

        {/* ステップインジケーター */}
        <div className="mb-8">
          <div className="flex items-center justify-center">
            <div className="flex items-center">
              <div className={`flex items-center ${step === 'shipping' ? 'text-primary-600' : 'text-gray-400'}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step === 'shipping' ? 'bg-primary-600 text-white' : 'bg-gray-200'}`}>
                  1
                </div>
                <span className="ml-2 font-semibold">配送先</span>
              </div>
              <div className="w-16 h-1 mx-4 bg-gray-300"></div>
              <div className={`flex items-center ${step === 'payment' ? 'text-primary-600' : 'text-gray-400'}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step === 'payment' ? 'bg-primary-600 text-white' : 'bg-gray-200'}`}>
                  2
                </div>
                <span className="ml-2 font-semibold">支払い方法</span>
              </div>
              <div className="w-16 h-1 mx-4 bg-gray-300"></div>
              <div className={`flex items-center ${step === 'confirm' ? 'text-primary-600' : 'text-gray-400'}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step === 'confirm' ? 'bg-primary-600 text-white' : 'bg-gray-200'}`}>
                  3
                </div>
                <span className="ml-2 font-semibold">確認</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* メインコンテンツ */}
          <div className="lg:col-span-2">
            {/* 配送先入力 */}
            {step === 'shipping' && (
              <form onSubmit={handleShippingSubmit} className="bg-white rounded-xl shadow-md p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-6">配送先情報</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      教育機関名 <span className="text-red-600">*</span>
                    </label>
                    <select
                      required
                      value={shippingAddress.institutionName}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, institutionName: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                    >
                      <option value="">選択してください</option>
                      {institutions.map((inst) => (
                        <option key={inst.id} value={inst.name}>
                          {inst.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      受取人名 <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={shippingAddress.recipientName}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, recipientName: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        郵便番号 <span className="text-red-600">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="123-4567"
                        value={shippingAddress.postalCode}
                        onChange={(e) => setShippingAddress({ ...shippingAddress, postalCode: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        都道府県 <span className="text-red-600">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={shippingAddress.prefecture}
                        onChange={(e) => setShippingAddress({ ...shippingAddress, prefecture: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      市区町村 <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={shippingAddress.city}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, city: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      番地 <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={shippingAddress.address}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, address: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      建物名・部屋番号
                    </label>
                    <input
                      type="text"
                      value={shippingAddress.building}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, building: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      電話番号 <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="03-1234-5678"
                      value={shippingAddress.phone}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, phone: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                    />
                  </div>
                </div>
                <div className="mt-6 flex gap-4">
                  <button
                    type="button"
                    onClick={() => router.push('/cart')}
                    className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-lg hover:bg-gray-300 transition-colors font-semibold"
                  >
                    カートに戻る
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-primary-600 text-white py-3 rounded-lg hover:bg-primary-700 transition-colors font-semibold"
                  >
                    次へ進む
                  </button>
                </div>
              </form>
            )}

            {/* 支払い方法選択 */}
            {step === 'payment' && (
              <form onSubmit={handlePaymentSubmit} className="bg-white rounded-xl shadow-md p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-6">支払い方法</h2>
                <div className="space-y-4">
                  <label className="flex items-start p-4 border-2 border-gray-300 rounded-lg cursor-pointer hover:border-primary-500 transition-colors">
                    <input
                      type="radio"
                      name="payment"
                      value="invoice"
                      checked={paymentMethod === 'invoice'}
                      onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                      className="mt-1 w-5 h-5 text-primary-600"
                    />
                    <div className="ml-4">
                      <div className="font-semibold text-gray-800">請求書払い（後払い）</div>
                      <div className="text-sm text-gray-600 mt-1">
                        請求書を郵送いたします。指定の支払期限までにお支払いください。
                      </div>
                    </div>
                  </label>
                  <label className="flex items-start p-4 border-2 border-gray-300 rounded-lg cursor-pointer hover:border-primary-500 transition-colors">
                    <input
                      type="radio"
                      name="payment"
                      value="bank-transfer"
                      checked={paymentMethod === 'bank-transfer'}
                      onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                      className="mt-1 w-5 h-5 text-primary-600"
                    />
                    <div className="ml-4">
                      <div className="font-semibold text-gray-800">銀行振込（前払い）</div>
                      <div className="text-sm text-gray-600 mt-1">
                        注文確定後、振込先情報をメールでお送りします。入金確認後の発送となります。
                      </div>
                    </div>
                  </label>
                  <label className="flex items-start p-4 border-2 border-gray-300 rounded-lg cursor-pointer hover:border-primary-500 transition-colors">
                    <input
                      type="radio"
                      name="payment"
                      value="credit-card"
                      checked={paymentMethod === 'credit-card'}
                      onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                      className="mt-1 w-5 h-5 text-primary-600"
                    />
                    <div className="ml-4">
                      <div className="font-semibold text-gray-800">クレジットカード</div>
                      <div className="text-sm text-gray-600 mt-1">
                        VISA、MasterCard、JCB、AMEX、Dinersがご利用いただけます。
                      </div>
                    </div>
                  </label>
                </div>
                <div className="mt-6 flex gap-4">
                  <button
                    type="button"
                    onClick={() => setStep('shipping')}
                    className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-lg hover:bg-gray-300 transition-colors font-semibold"
                  >
                    戻る
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-primary-600 text-white py-3 rounded-lg hover:bg-primary-700 transition-colors font-semibold"
                  >
                    次へ進む
                  </button>
                </div>
              </form>
            )}

            {/* 注文確認 */}
            {step === 'confirm' && (
              <div className="bg-white rounded-xl shadow-md p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-6">注文内容の確認</h2>

                {/* 配送先情報 */}
                <div className="mb-6 pb-6 border-b">
                  <h3 className="font-semibold text-gray-800 mb-3">配送先</h3>
                  <div className="text-gray-700 space-y-1">
                    <p>{shippingAddress.institutionName}</p>
                    <p>{shippingAddress.recipientName} 様</p>
                    <p>〒{shippingAddress.postalCode}</p>
                    <p>
                      {shippingAddress.prefecture}
                      {shippingAddress.city}
                      {shippingAddress.address}
                    </p>
                    {shippingAddress.building && <p>{shippingAddress.building}</p>}
                    <p>TEL: {shippingAddress.phone}</p>
                  </div>
                </div>

                {/* 支払い方法 */}
                <div className="mb-6 pb-6 border-b">
                  <h3 className="font-semibold text-gray-800 mb-3">支払い方法</h3>
                  <p className="text-gray-700">
                    {paymentMethod === 'invoice' && '請求書払い（後払い）'}
                    {paymentMethod === 'bank-transfer' && '銀行振込（前払い）'}
                    {paymentMethod === 'credit-card' && 'クレジットカード'}
                  </p>
                </div>

                {/* 注文商品 */}
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-800 mb-3">注文商品</h3>
                  <div className="space-y-3">
                    {items.map((item) => (
                      <div key={item.material.id} className="flex justify-between text-gray-700">
                        <span>
                          {item.material.title} × {item.quantity}
                        </span>
                        <span className="font-semibold">
                          ¥{(item.material.price * item.quantity).toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex gap-4">
                  <button
                    type="button"
                    onClick={() => setStep('payment')}
                    className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-lg hover:bg-gray-300 transition-colors font-semibold"
                  >
                    戻る
                  </button>
                  <button
                    onClick={handleConfirmOrder}
                    className="flex-1 bg-accent-500 text-white py-3 rounded-lg hover:bg-accent-600 transition-colors font-semibold"
                  >
                    注文を確定する
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* 注文サマリー（サイドバー） */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-24">
              <h3 className="text-lg font-bold text-gray-800 mb-4">注文サマリー</h3>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-700">
                  <span>商品小計</span>
                  <span>¥{totalPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>送料</span>
                  <span>{shippingFee === 0 ? '無料' : `¥${shippingFee}`}</span>
                </div>
                <div className="border-t pt-3">
                  <div className="flex justify-between text-lg font-bold text-gray-800">
                    <span>合計</span>
                    <span>¥{finalTotal.toLocaleString()}</span>
                  </div>
                </div>
              </div>
              <div className="text-xs text-gray-600 bg-gray-50 p-3 rounded-lg">
                <p>※ 税込価格です</p>
                <p>※ 5,000円以上のご注文で送料無料</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
