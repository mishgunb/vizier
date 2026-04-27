import { useState, useEffect } from 'react';

export const useFavorites = () => {
  const [favorites, setFavorites] = useState([]);

  // Загрузка из localStorage при запуске
  useEffect(() => {
    const stored = localStorage.getItem('veasier_favorites');
    if (stored) {
      setFavorites(JSON.parse(stored));
    }
  }, []);

  // Сохранение в localStorage
  const saveToStorage = (newFavorites) => {
    localStorage.setItem('veasier_favorites', JSON.stringify(newFavorites));
    setFavorites(newFavorites);
  };

  // Добавление в избранное
  const addToFavorites = (supplier) => {
    const newFavorite = {
      ...supplier,
      id: `fav_${Date.now()}_${supplier.company_name.replace(/\s/g, '_')}`,
      addedAt: new Date().toISOString()
    };
    
    if (!favorites.some(f => f.company_name === supplier.company_name)) {
      saveToStorage([...favorites, newFavorite]);
    }
  };

  // Удаление из избранного
  const removeFromFavorites = (id) => {
    saveToStorage(favorites.filter(f => f.id !== id));
  };

  // Проверка, в избранном ли поставщик
  const isFavorite = (companyName) => {
    return favorites.some(f => f.company_name === companyName);
  };

  return {
    favorites,
    addToFavorites,
    removeFromFavorites,
    isFavorite,
  };
};