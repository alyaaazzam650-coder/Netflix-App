import React, { createContext, useContext, useState, PropsWithChildren } from 'react';
import { Movie } from "../Home/data/movie";

interface WishlistContextType {
  wishlist: Movie[];
  toggleWishlist: (movie: Movie) => void;
  removeFromWishlist: (id: string) => void;
  isInWishlist: (id: string) => boolean;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export const WishlistProvider: React.FC<PropsWithChildren> = ({ children }) => {
  const [wishlist, setWishlist] = useState<Movie[]>([]);

  const toggleWishlist = (movie: Movie): void => {
    setWishlist((prev) =>
      prev.find((m) => m.id === movie.id)
        ? prev.filter((m) => m.id !== movie.id)
        : [...prev, movie]
    );
  };

  const removeFromWishlist = (id: string): void => {
    setWishlist((prev) => prev.filter((m) => m.id !== id));
  };

  const isInWishlist = (id: string): boolean => {
    return wishlist.some((m) => m.id === id);
  };

  return (
    <WishlistContext.Provider value={{ wishlist, toggleWishlist, removeFromWishlist, isInWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = (): WishlistContextType => {
  const context = useContext(WishlistContext);
  if (!context) throw new Error('useWishlist must be used within WishlistProvider');
  return context;
};