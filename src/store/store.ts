import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import carReducer from './slices/carSlice';
import productReducer from './slices/productSlice';
import repairReducer from './slices/repairSlice';
import quoteReducer from './slices/quoteSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    car: carReducer,
    product: productReducer,
    repair: repairReducer,
    quote: quoteReducer,
  },
});
