import { configureStore } from '@reduxjs/toolkit';
import searchReducer from './features/searchSlice';
import collectionReducer from './features/collectionSlice';

export const store = configureStore({
  reducer: {
    // Add your reducers here
    search:searchReducer,
    collection:collectionReducer
  },
})