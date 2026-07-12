import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './slices/cartSlice.js';
import favoritesReducer from './slices/favoritesSlice.js';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    favorites: favoritesReducer,
  },
});
