'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import MaterialCard from '@/components/MaterialCard';
import SearchBar from '@/components/SearchBar';
import FilterPanel from '@/components/FilterPanel';
import { materials } from '@/data/materials';
import { Material, FilterOptions, SortOption } from '@/types';

function MaterialsContent() {
  const searchParams = useSearchParams();
  const [filteredMaterials, setFilteredMaterials] = useState<Material[]>(materials);
  const [filters, setFilters] = useState<FilterOptions>({});
  const [sortOption, setSortOption] = useState<SortOption>('popular');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    // URLパラメータから初期フィルターを設定
    const initialFilters: FilterOptions = {};
    const institutionType = searchParams.get('institutionType');
    const search = searchParams.get('search');
    const sort = searchParams.get('sort');

    if (institutionType) {
      initialFilters.institutionType = institutionType as any;
    }
    if (search) {
      initialFilters.searchQuery = search;
    }
    if (sort) {
      setSortOption(sort as SortOption);
    }

    setFilters(initialFilters);
  }, [searchParams]);

  useEffect(() => {
    let result = [...materials];

    // フィルタリング
    if (filters.institutionType) {
      result = result.filter((m) => m.institutionType === filters.institutionType);
    }
    if (filters.subject) {
      result = result.filter((m) => m.subject === filters.subject);
    }
    if (filters.materialType) {
      result = result.filter((m) => m.materialType === filters.materialType);
    }
    if (filters.minPrice !== undefined) {
      result = result.filter((m) => m.price >= filters.minPrice!);
    }
    if (filters.maxPrice !== undefined) {
      result = result.filter((m) => m.price <= filters.maxPrice!);
    }
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      result = result.filter(
        (m) =>
          m.title.toLowerCase().includes(query) ||
          m.description.toLowerCase().includes(query) ||
          m.publisher.toLowerCase().includes(query)
      );
    }

    // ソート
    switch (sortOption) {
      case 'popular':
        result.sort((a, b) => {
          if (a.isPopular && !b.isPopular) return -1;
          if (!a.isPopular && b.isPopular) return 1;
          return (b.reviewCount || 0) - (a.reviewCount || 0);
        });
        break;
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        result.sort((a, b) => {
          if (a.isNew && !b.isNew) return -1;
          if (!a.isNew && b.isNew) return 1;
          return 0;
        });
        break;
    }

    setFilteredMaterials(result);
  }, [filters, sortOption]);

  const handleSearch = (query: string) => {
    setFilters({ ...filters, searchQuery: query });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ヘッダーセクション */}
      <div className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">教材を探す</h1>
          <SearchBar onSearch={handleSearch} />
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex gap-8">
          {/* サイドバー - フィルター */}
          <aside className={`${showFilters ? 'block' : 'hidden'} lg:block w-full lg:w-64 flex-shrink-0`}>
            <div className="sticky top-24">
              <FilterPanel filters={filters} onFilterChange={setFilters} />
            </div>
          </aside>

          {/* メインコンテンツ */}
          <div className="flex-1">
            {/* ツールバー */}
            <div className="bg-white rounded-xl shadow-sm p-4 mb-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                  </svg>
                  フィルター
                </button>
                <span className="text-gray-600">
                  {filteredMaterials.length}件の教材
                </span>
              </div>

              <div className="flex items-center gap-2">
                <label className="text-sm text-gray-600">並び替え:</label>
                <select
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value as SortOption)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                >
                  <option value="popular">人気順</option>
                  <option value="newest">新着順</option>
                  <option value="price-asc">価格が安い順</option>
                  <option value="price-desc">価格が高い順</option>
                </select>
              </div>
            </div>

            {/* 教材グリッド */}
            {filteredMaterials.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredMaterials.map((material) => (
                  <MaterialCard key={material.id} material={material} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-sm p-12 text-center">
                <div className="text-6xl mb-4">😔</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  教材が見つかりませんでした
                </h3>
                <p className="text-gray-600 mb-6">
                  検索条件を変更して再度お試しください
                </p>
                <button
                  onClick={() => setFilters({})}
                  className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors"
                >
                  フィルターをクリア
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MaterialsPage() {
  return (
    <Suspense fallback={<div className="container mx-auto px-4 py-8">読み込み中...</div>}>
      <MaterialsContent />
    </Suspense>
  );
}
