'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import MaterialCard from '@/components/MaterialCard';
import SearchBar from '@/components/SearchBar';
import { materials } from '@/data/materials';
import { InstitutionType } from '@/types';

export default function HomePage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  // 人気の教材を取得
  const popularMaterials = materials
    .filter((m) => m.isPopular)
    .slice(0, 8);

  // 新着教材を取得
  const newMaterials = materials
    .filter((m) => m.isNew)
    .slice(0, 4);

  const handleSearch = (query: string) => {
    if (query.trim()) {
      router.push(`/materials?search=${encodeURIComponent(query)}`);
    }
  };

  const handleCategoryClick = (institutionType: InstitutionType) => {
    router.push(`/materials?institutionType=${institutionType}`);
  };

  return (
    <div>
      {/* ヒーローセクション */}
      <section className="bg-gradient-to-br from-primary-500 via-primary-600 to-primary-700 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              教育の未来を創る
              <br />
              学習教材マーケットプレイス
            </h1>
            <p className="text-xl mb-8 text-primary-100">
              小学校・中学校・高校向けの高品質な学習教材を簡単に検索・購入
            </p>
            <div className="max-w-2xl mx-auto">
              <SearchBar onSearch={handleSearch} placeholder="教材名、出版社、キーワードで検索..." />
            </div>
          </div>
        </div>
      </section>

      {/* 教育機関別カテゴリー */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
            教育機関で探す
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* 小学校 */}
            <button
              onClick={() => handleCategoryClick('elementary')}
              className="group bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-2xl hover:shadow-xl transition-all hover:scale-105"
            >
              <div className="text-6xl mb-4">🎒</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2 group-hover:text-primary-600">
                小学校
              </h3>
              <p className="text-gray-600">
                1年生〜6年生向けの教材
              </p>
            </button>

            {/* 中学校 */}
            <button
              onClick={() => handleCategoryClick('junior-high')}
              className="group bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-2xl hover:shadow-xl transition-all hover:scale-105"
            >
              <div className="text-6xl mb-4">📖</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2 group-hover:text-primary-600">
                中学校
              </h3>
              <p className="text-gray-600">
                基礎から応用まで幅広く
              </p>
            </button>

            {/* 高校 */}
            <button
              onClick={() => handleCategoryClick('high')}
              className="group bg-gradient-to-br from-purple-50 to-purple-100 p-8 rounded-2xl hover:shadow-xl transition-all hover:scale-105"
            >
              <div className="text-6xl mb-4">🎓</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2 group-hover:text-primary-600">
                高等学校
              </h3>
              <p className="text-gray-600">
                大学受験・専門学習まで
              </p>
            </button>
          </div>
        </div>
      </section>

      {/* 人気の教材 */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-800">人気の教材</h2>
            <Link
              href="/materials?sort=popular"
              className="text-primary-600 hover:text-primary-700 font-semibold"
            >
              すべて見る →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularMaterials.map((material) => (
              <MaterialCard key={material.id} material={material} />
            ))}
          </div>
        </div>
      </section>

      {/* 新着教材 */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-800">新着教材</h2>
            <Link
              href="/materials?sort=newest"
              className="text-primary-600 hover:text-primary-700 font-semibold"
            >
              すべて見る →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {newMaterials.map((material) => (
              <MaterialCard key={material.id} material={material} />
            ))}
          </div>
        </div>
      </section>

      {/* 特徴セクション */}
      <section className="py-16 bg-gradient-to-br from-primary-50 to-accent-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
            eduマートの特徴
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">豊富な教材</h3>
              <p className="text-gray-600">
                小中高の全教科に対応した幅広い教材ラインナップ
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-accent-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">信頼の品質</h3>
              <p className="text-gray-600">
                厳選された出版社の高品質な教材のみを掲載
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">スピーディ配送</h3>
              <p className="text-gray-600">
                ご注文から最短翌日配送。急ぎの教材にも対応
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTAセクション */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            今すぐ教材を探し始めましょう
          </h2>
          <p className="text-xl mb-8 text-primary-100">
            数千点の教材から、あなたの学校にぴったりの教材を見つけてください
          </p>
          <Link
            href="/materials"
            className="inline-block bg-white text-primary-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors"
          >
            教材を探す
          </Link>
        </div>
      </section>
    </div>
  );
}
