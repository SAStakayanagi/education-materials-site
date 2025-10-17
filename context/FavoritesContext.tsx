'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Material } from '@/types';

interface FavoritesContextType {
  favorites: Material[];
  addToFavorites: (material: Material) => void;
  removeFromFavorites: (materialId: string) => void;
  isFavorite: (materialId: string) => boolean;
  toggleFavorite: (material: Material) => void;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(
  undefined
);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<Material[]>([]);

  // ローカルストレージから初期化
  useEffect(() => {
    const savedFavorites = localStorage.getItem('favorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  // お気に入り変更時にローカルストレージに保存
  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  const addToFavorites = (material: Material) => {
    setFavorites((prevFavorites) => {
      if (prevFavorites.some((fav) => fav.id === material.id)) {
        return prevFavorites;
      }
      return [...prevFavorites, material];
    });
  };

  const removeFromFavorites = (materialId: string) => {
    setFavorites((prevFavorites) =>
      prevFavorites.filter((fav) => fav.id !== materialId)
    );
  };

  const isFavorite = (materialId: string) => {
    return favorites.some((fav) => fav.id === materialId);
  };

  const toggleFavorite = (material: Material) => {
    if (isFavorite(material.id)) {
      removeFromFavorites(material.id);
    } else {
      addToFavorites(material);
    }
  };

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        addToFavorites,
        removeFromFavorites,
        isFavorite,
        toggleFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (context === undefined) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
}
