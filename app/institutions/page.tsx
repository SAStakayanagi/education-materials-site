'use client';

import { useState } from 'react';
import { institutions } from '@/data/institutions';
import { InstitutionType } from '@/types';

const institutionTypeLabels: Record<InstitutionType, string> = {
  elementary: '小学校',
  'junior-high': '中学校',
  high: '高等学校',
};

export default function InstitutionsPage() {
  const [filterType, setFilterType] = useState<InstitutionType | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredInstitutions = institutions.filter((inst) => {
    const matchesType = filterType === 'all' || inst.type === filterType;
    const matchesSearch =
      searchQuery === '' ||
      inst.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inst.prefecture.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inst.city.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">教育機関管理</h1>
          <p className="text-primary-100">
            登録されている教育機関の一覧と情報を管理できます
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* 検索・フィルター */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                検索
              </label>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="教育機関名、都道府県、市区町村で検索..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                種別で絞り込み
              </label>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value as InstitutionType | 'all')}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
              >
                <option value="all">すべて</option>
                <option value="elementary">小学校</option>
                <option value="junior-high">中学校</option>
                <option value="high">高等学校</option>
              </select>
            </div>
          </div>
          <div className="mt-4 text-sm text-gray-600">
            {filteredInstitutions.length}件の教育機関が見つかりました
          </div>
        </div>

        {/* 教育機関リスト */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredInstitutions.map((institution) => (
            <div
              key={institution.id}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-shadow"
            >
              {/* ヘッダー */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-800 mb-2">
                    {institution.name}
                  </h3>
                  <span className="inline-block px-3 py-1 bg-primary-100 text-primary-700 text-sm font-semibold rounded">
                    {institutionTypeLabels[institution.type]}
                  </span>
                </div>
              </div>

              {/* 情報 */}
              <div className="space-y-3 text-sm text-gray-700">
                <div className="flex items-start gap-2">
                  <svg
                    className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <span>
                    {institution.prefecture}
                    {institution.city}
                    {institution.address}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <svg
                    className="w-5 h-5 text-gray-400 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  <span>{institution.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg
                    className="w-5 h-5 text-gray-400 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  <span>{institution.email}</span>
                </div>
              </div>

              {/* フッター */}
              <div className="mt-4 pt-4 border-t flex items-center justify-between">
                <div className="text-sm text-gray-600">
                  <div className="font-semibold">校長: {institution.principalName}</div>
                  <div>生徒数: {institution.studentCount.toLocaleString()}名</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 結果なし */}
        {filteredInstitutions.length === 0 && (
          <div className="bg-white rounded-xl shadow-md p-12 text-center">
            <div className="text-6xl mb-4">🏫</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              教育機関が見つかりませんでした
            </h3>
            <p className="text-gray-600 mb-6">
              検索条件を変更して再度お試しください
            </p>
            <button
              onClick={() => {
                setFilterType('all');
                setSearchQuery('');
              }}
              className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors font-semibold"
            >
              フィルターをクリア
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
