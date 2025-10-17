'use client';

import Link from 'next/link';
import { useFavorites } from '@/context/FavoritesContext';
import MaterialCard from '@/components/MaterialCard';

export default function FavoritesPage() {
  const { favorites } = useFavorites();

  if (favorites.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-8xl mb-6">❤️</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            お気に入りはまだありません
          </h2>
          <p className="text-gray-600 mb-8">
            気になる教材を見つけたら、ハートマークをクリックしてお気に入りに追加しましょう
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
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">お気に入り</h1>
          <p className="text-gray-600">{favorites.length}件の教材</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {favorites.map((material) => (
            <MaterialCard key={material.id} material={material} />
          ))}
        </div>
      </div>
    </div>
  );
}
