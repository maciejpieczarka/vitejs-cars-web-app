import { create } from 'zustand';

import { persist } from 'zustand/middleware';

interface CarUiStore {
  searchTerm: string;
  showFavoritesOnly: boolean;
  //user
  favoriteCarIdsByUser: Record<string, string[]>;

  setSearchTerm: (val: string) => void;
  setShowFavoritesOnly: (val: boolean) => void;
  toggleFavorite: (userId: string, id: string) => void;
  removeFavorite: (userId: string, id: string) => void;
  clearFavorites: (userId: string) => void;
}

export const useCarUiStore = create<CarUiStore>()(
  persist(
    set => ({
      searchTerm: '',
      showFavoritesOnly: false,
      favoriteCarIdsByUser: {},

      setSearchTerm: term => {
        set({
          searchTerm: term
        });
      },

      setShowFavoritesOnly: val => {
        set({
          showFavoritesOnly: val
        });
      },
      toggleFavorite: (userId, carId) => {
        set(state => {
          const current = state.favoriteCarIdsByUser[userId] ?? [];
          const updated = current.includes(carId)
            ? current.filter(id => id !== carId)
            : [...current, carId];
          return {
            favoriteCarIdsByUser: {
              ...state.favoriteCarIdsByUser,
              [userId]: updated
            }
          };
        });
      },
      removeFavorite: (userId, carId) => {
        set(state => {
          const current = state.favoriteCarIdsByUser[userId] ?? [];
          return {
            favoriteCarIdsByUser: {
              ...state.favoriteCarIdsByUser,
              [userId]: current.filter(id => id !== carId)
            }
          };
        });
      },

      clearFavorites: userId => {
        set(state => ({
          favoriteCarIdsByUser: {
            ...state.favoriteCarIdsByUser,
            [userId]: []
          }
        }));
      }
    }),
    {
      name: 'cars-ui-store',
      partialize: state => ({
        favoriteCarIdsByUser: state.favoriteCarIdsByUser
      })
    }
  )
);
