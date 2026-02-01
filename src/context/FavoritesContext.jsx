import { createContext, useContext, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const FavoritesContext = createContext({
    favorites: [],
    addFavorite: (_item) => { },
    removeFavorite: (_id) => { },
    isFavorite: (_id) => false,
    clearFavorites: () => { },
});

export const FavoritesProvider = ({ children }) => {
    const [favorites, setFavorites] = useLocalStorage('show7-favorites', []);

    const addFavorite = (item) => {
        setFavorites((prev) => {
            if (prev.some((fav) => fav.id === item.id)) return prev;
            return [...prev, item];
        });
    };

    const removeFavorite = (id) => {
        setFavorites((prev) => prev.filter((item) => item.id !== id));
    };

    const isFavorite = (id) => {
        return favorites.some((item) => item.id === id);
    };

    const clearFavorites = () => {
        setFavorites([]);
    };

    const value = useMemo(() => ({
        favorites, addFavorite, removeFavorite, isFavorite, clearFavorites
    }), [favorites]);

    return (
        <FavoritesContext.Provider value={value}>
            {children}
        </FavoritesContext.Provider>
    );
};

export const useFavorites = () => useContext(FavoritesContext);
