import { configureStore } from '@reduxjs/toolkit';
import { useDispatch, useSelector} from 'react-redux';
import type { TypedUseSelectorHook } from 'react-redux';
import recipesReducer from '../slices/recipes/recipieSlice';
import sessionReducer from '../slices/session/sessionSlice';

export const store = configureStore({
  reducer: {
    recipes: recipesReducer,
    session: sessionReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;